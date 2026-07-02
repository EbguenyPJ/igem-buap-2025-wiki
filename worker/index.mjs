/**
 * Worker de Cloudflare: backend de producción del chatbot Tochtli.
 *
 * Es el equivalente del plugin local `tochtli/chat-plugin.mjs`, pero desplegado
 * como función serverless para que la wiki ESTÁTICA de iGEM pueda usar el chat.
 * La API key vive aquí como secreto (nunca en el navegador). Comparte toda la
 * lógica de RAG con el desarrollo local vía `tochtli/core.mjs`.
 *
 * Se llama a la Messages API por `fetch` directo (en vez del SDK) porque es lo
 * más robusto en el runtime de los Workers y facilita el streaming SSE→texto.
 *
 * Configuración: ver `wrangler.toml` y la guía de despliegue en TOCHTLI_CHATBOT.md.
 */

import knowledgeBase from "../src/generated/tochtli-knowledge-base.json";
import {
  createKnowledge,
  sanitizeMessages,
  buildRequestBody,
  friendlyError,
  MAX_QUESTION_CHARS,
} from "../tochtli/core.mjs";

// Se construye una sola vez por instancia (arranque en frío).
const knowledge = createKnowledge(knowledgeBase.chunks);

const ANTHROPIC_URL = "https://api.anthropic.com/v1/messages";
const DEFAULT_MODEL = "claude-haiku-4-5";
const DEFAULT_ORIGINS = "https://2025.igem.wiki,http://localhost:5173";

function allowedOrigins(env) {
  return (env.ALLOWED_ORIGINS || DEFAULT_ORIGINS)
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);
}

function corsHeaders(origin, allowlist) {
  const allow = origin && allowlist.includes(origin) ? origin : allowlist[0] || "*";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(status, obj, cors) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...cors },
  });
}

/** Convierte el stream SSE de Anthropic en texto plano (solo los text_delta). */
function sseToText(upstreamBody) {
  const reader = upstreamBody.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";
  return new ReadableStream({
    async pull(controller) {
      const { done, value } = await reader.read();
      if (done) {
        controller.close();
        return;
      }
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const data = trimmed.slice(5).trim();
        if (!data || data === "[DONE]") continue;
        try {
          const evt = JSON.parse(data);
          if (evt.type === "content_block_delta" && evt.delta?.type === "text_delta") {
            controller.enqueue(encoder.encode(evt.delta.text));
          }
        } catch {
          /* fragmento SSE incompleto: se ignora */
        }
      }
    },
    cancel() {
      reader.cancel();
    },
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowlist = allowedOrigins(env);
    const cors = corsHeaders(origin, allowlist);

    // Preflight CORS
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== "POST") {
      return json(405, { error: "Método no permitido." }, cors);
    }
    // Rechaza orígenes no permitidos (permite peticiones sin Origin: curl/tests).
    if (origin && !allowlist.includes(origin)) {
      return json(403, { error: "Origen no permitido." }, cors);
    }

    if (!env.ANTHROPIC_API_KEY) {
      return json(503, { error: "El asistente no está configurado." }, cors);
    }

    // Rate limiting por IP (si el binding está configurado; si no, no bloquea).
    if (env.RATE_LIMITER) {
      const ip = request.headers.get("CF-Connecting-IP") || "anon";
      try {
        const { success } = await env.RATE_LIMITER.limit({ key: ip });
        if (!success) {
          return json(429, { error: "Hay muchas preguntas ahora mismo. Intenta de nuevo en unos segundos." }, cors);
        }
      } catch {
        /* si el limiter falla, no bloqueamos la petición */
      }
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return json(400, { error: "Cuerpo de la petición inválido." }, cors);
    }

    const messages = sanitizeMessages(body.messages);
    if (!messages.length) return json(400, { error: "No hay ningún mensaje del usuario." }, cors);
    const query = messages[messages.length - 1].content;
    if (query.length > MAX_QUESTION_CHARS) {
      return json(400, { error: `La pregunta es demasiado larga (máx. ${MAX_QUESTION_CHARS} caracteres).` }, cors);
    }

    const { contextText, sources } = knowledge.select(query);
    const model = env.TOCHTLI_MODEL || DEFAULT_MODEL;

    let upstream;
    try {
      upstream = await fetch(ANTHROPIC_URL, {
        method: "POST",
        headers: {
          "x-api-key": env.ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
          "content-type": "application/json",
        },
        body: JSON.stringify({ ...buildRequestBody({ model, contextText, messages }), stream: true }),
      });
    } catch {
      return json(502, { error: friendlyError(502) }, cors);
    }

    // Errores de la API ANTES de emitir texto → estado y mensaje claros.
    if (!upstream.ok || !upstream.body) {
      const detail = await upstream.text().catch(() => "");
      return json(502, { error: friendlyError(upstream.status, detail) }, cors);
    }

    return new Response(sseToText(upstream.body), {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Tochtli-Sources": encodeURIComponent(JSON.stringify(sources)),
        ...cors,
        "Access-Control-Expose-Headers": "X-Tochtli-Sources",
      },
    });
  },
};
