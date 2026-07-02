import { useEffect, useRef, useState } from "react";
import { Send, X, Sparkles } from "lucide-react";

/**
 * Chatbot flotante "Tochtli" (RAG).
 *
 * Envía la conversación a /api/chat (servidor de desarrollo de Vite), que
 * recupera contenido del sitio y responde con Claude Haiku 4.5 en streaming.
 * El avatar se puede cambiar por cualquier imagen de Tochtli editando AVATAR_URL.
 */

const AVATAR_URL = "https://static.igem.wiki/teams/5575/wikisresource/tochtli-happy.webp";

// En desarrollo se usa el proxy local del servidor de Vite ("/api/chat").
// En producción se define VITE_CHAT_API_URL con la URL del Worker de Cloudflare.
const API_URL = import.meta.env.VITE_CHAT_API_URL || "/api/chat";

type Role = "user" | "assistant";
interface Message {
  role: Role;
  content: string;
  sources?: string[];
}

const GREETING: Message = {
  role: "assistant",
  content:
    "¡Hola! Soy Tochtli 🐰, el guardián del aliento. Pregúntame lo que quieras sobre nuestro proyecto de surfactante pulmonar, el equipo o el sitio. / Hi! I'm Tochtli — ask me anything about our project.",
};

export function TochtliChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll al último mensaje.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isStreaming]);

  // Enfoca el input al abrir.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || isStreaming) return;

    const history: Message[] = [...messages, { role: "user", content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setIsStreaming(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Se envía todo el historial menos el saludo inicial (que no cuenta como turno real).
        body: JSON.stringify({
          messages: history.map(({ role, content }) => ({ role, content })),
        }),
      });

      if (!res.ok || !res.body) {
        const info = await res.json().catch(() => ({}));
        throw new Error(info.error || `Error ${res.status}`);
      }

      let sources: string[] = [];
      try {
        sources = JSON.parse(decodeURIComponent(res.headers.get("X-Tochtli-Sources") || "%5B%5D"));
      } catch {
        sources = [];
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      // eslint-disable-next-line no-constant-condition
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const next = [...prev];
          next[next.length - 1] = { role: "assistant", content: acc };
          return next;
        });
      }

      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = {
          role: "assistant",
          content: acc || "…",
          sources: sources.length ? sources : undefined,
        };
        return next;
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Error desconocido";
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = {
          role: "assistant",
          content: `Ups, algo salió mal: ${msg}`,
        };
        return next;
      });
    } finally {
      setIsStreaming(false);
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <>
      {/* Botón flotante */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Abrir el chat con Tochtli"
          className="fixed bottom-6 right-6 z-[60] flex items-center gap-2 rounded-full bg-[#292B60] py-2 pl-2 pr-4 text-white shadow-xl transition-transform hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#B8C8E8] motion-safe:animate-bounce"
        >
          <img
            src={AVATAR_URL}
            alt="Tochtli"
            className="size-10 rounded-full border-2 border-white object-cover"
          />
          <span className="hidden text-sm font-semibold sm:inline">Pregúntale a Tochtli</span>
        </button>
      )}

      {/* Panel de chat */}
      {open && (
        <div
          role="dialog"
          aria-label="Chat con Tochtli"
          className="fixed bottom-6 right-6 z-[60] flex h-[70vh] max-h-[600px] w-[92vw] max-w-[400px] flex-col overflow-hidden rounded-2xl border border-[#B8C8E8]/40 bg-[#FFFAF5] shadow-2xl"
        >
          {/* Encabezado */}
          <header className="flex items-center justify-between bg-[#292B60] px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <img
                src={AVATAR_URL}
                alt="Tochtli"
                className="size-9 rounded-full border-2 border-white/80 object-cover"
              />
              <div className="leading-tight">
                <p className="text-sm font-bold">Tochtli</p>
                <p className="flex items-center gap-1 text-xs text-[#B8C8E8]">
                  <Sparkles className="size-3" /> Guardián del aliento
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Cerrar el chat"
              className="rounded-full p-1.5 transition-colors hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="size-5" />
            </button>
          </header>

          {/* Mensajes */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-3 py-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "rounded-br-sm bg-[#292B60] text-white"
                      : "rounded-bl-sm border border-[#B8C8E8]/40 bg-white text-[#292B60]"
                  }`}
                >
                  {m.content ||
                    (isStreaming && i === messages.length - 1 ? (
                      <span className="inline-flex gap-1">
                        <span className="size-1.5 animate-bounce rounded-full bg-[#B8C8E8] [animation-delay:-0.3s]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-[#B8C8E8] [animation-delay:-0.15s]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-[#B8C8E8]" />
                      </span>
                    ) : null)}
                  {m.sources && m.sources.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1 border-t border-[#B8C8E8]/30 pt-2">
                      {m.sources.map((s) => (
                        <span
                          key={s}
                          className="rounded-full bg-[#B8C8E8]/25 px-2 py-0.5 text-[10px] font-medium text-[#292B60]/80"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Entrada */}
          <div className="border-t border-[#B8C8E8]/40 bg-white p-2">
            <div className="flex items-end gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                disabled={isStreaming}
                placeholder="Escribe tu pregunta…"
                className="flex-1 rounded-xl border border-[#B8C8E8]/60 bg-[#FFFAF5] px-3 py-2 text-sm text-[#292B60] outline-none placeholder:text-[#292B60]/40 focus:border-[#292B60] disabled:opacity-60"
              />
              <button
                onClick={sendMessage}
                disabled={isStreaming || !input.trim()}
                aria-label="Enviar mensaje"
                className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#292B60] text-white transition-colors hover:bg-[#292B60]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8C8E8] disabled:opacity-40"
              >
                <Send className="size-4" />
              </button>
            </div>
            <p className="mt-1 px-1 text-center text-[10px] text-[#292B60]/40">
              Tochtli responde con información del sitio y puede equivocarse. Tus preguntas se
              procesan con la API de Anthropic (Claude); no escribas datos personales.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
