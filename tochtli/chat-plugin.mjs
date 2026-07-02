/**
 * Plugin de Vite: endpoint local /api/chat para el chatbot Tochtli (RAG).
 *
 * Corre dentro del proceso de `vite dev`, por lo que la API key de Anthropic
 * NUNCA llega al navegador. Comparte toda la lógica (contexto, petición) con el
 * Worker de producción a través de `core.mjs`. En producción esta misma lógica
 * vive en `worker/index.mjs` (Cloudflare Workers) — ver TOCHTLI_CHATBOT.md.
 */

import fs from "node:fs";
import { buildKnowledgeBase, KNOWLEDGE_BASE_PATH } from "./build-knowledge-base.mjs";
import {
  createKnowledge,
  sanitizeMessages,
  buildRequestBody,
  friendlyError,
  MAX_QUESTION_CHARS,
} from "./core.mjs";

const MODEL_DEFAULT = "claude-haiku-4-5";

async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

export default function tochtliChatPlugin(options = {}) {
  const apiKey = options.apiKey || process.env.ANTHROPIC_API_KEY || "";
  const model = options.model || process.env.TOCHTLI_MODEL || MODEL_DEFAULT;

  let knowledge = null;

  async function ensureKnowledge() {
    if (knowledge) return;
    let chunks;
    try {
      ({ chunks } = await buildKnowledgeBase({ write: true, quiet: false }));
    } catch (err) {
      // Si falla la construcción, intenta leer un JSON previo.
      if (fs.existsSync(KNOWLEDGE_BASE_PATH)) {
        chunks = JSON.parse(fs.readFileSync(KNOWLEDGE_BASE_PATH, "utf8")).chunks;
      } else {
        throw err;
      }
    }
    knowledge = createKnowledge(chunks);
  }

  return {
    name: "tochtli-chat",
    apply: "serve", // solo en desarrollo (vite dev)
    async configureServer(server) {
      try {
        await ensureKnowledge();
      } catch (err) {
        server.config.logger.error(`🐰 [Tochtli] No se pudo construir la base de conocimiento: ${err.message}`);
      }
      if (!apiKey) {
        server.config.logger.warn(
          "🐰 [Tochtli] Falta ANTHROPIC_API_KEY en tu archivo .env — el chat responderá con un aviso hasta que la agregues.",
        );
      }

      server.middlewares.use("/api/chat", async (req, res, next) => {
        if (req.method !== "POST") return next();

        const sendJson = (status, obj) => {
          res.statusCode = status;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(JSON.stringify(obj));
        };

        try {
          if (!apiKey) {
            return sendJson(503, {
              error:
                "El asistente no está configurado. Agrega ANTHROPIC_API_KEY a tu archivo .env y reinicia el servidor de desarrollo.",
            });
          }

          const body = await readJsonBody(req);
          const messages = sanitizeMessages(body.messages);
          if (!messages.length) return sendJson(400, { error: "No hay ningún mensaje del usuario." });
          const query = messages[messages.length - 1].content;
          if (query.length > MAX_QUESTION_CHARS) {
            return sendJson(400, { error: `La pregunta es demasiado larga (máx. ${MAX_QUESTION_CHARS} caracteres).` });
          }

          await ensureKnowledge();
          const { contextText, sources } = knowledge.select(query);

          // Import perezoso del SDK para no penalizar el arranque del servidor.
          const { default: Anthropic } = await import("@anthropic-ai/sdk");
          const client = new Anthropic({ apiKey });

          const stream = client.messages.stream(buildRequestBody({ model, contextText, messages }));

          // Diferimos las cabeceras hasta el primer token: así, si la llamada
          // falla antes de emitir texto, devolvemos un error JSON claro.
          let started = false;
          const begin = () => {
            if (started) return;
            started = true;
            res.statusCode = 200;
            res.setHeader("Content-Type", "text/plain; charset=utf-8");
            res.setHeader("Cache-Control", "no-store");
            res.setHeader("X-Tochtli-Sources", encodeURIComponent(JSON.stringify(sources)));
          };

          stream.on("text", (delta) => {
            begin();
            res.write(delta);
          });
          await stream.finalMessage();
          begin();
          res.end();
        } catch (err) {
          server.config.logger.error(`🐰 [Tochtli] Error en /api/chat: ${err?.message || err}`);
          if (!res.headersSent) {
            const status = typeof err?.status === "number" ? err.status : 500;
            sendJson(status >= 400 && status < 500 ? 502 : 500, {
              error: friendlyError(status, String(err?.message || "")),
            });
          } else {
            res.end();
          }
        }
      });
    },
  };
}
