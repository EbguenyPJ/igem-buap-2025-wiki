/**
 * Construye la base de conocimiento de Tochtli a partir del contenido del sitio.
 *
 * Recorre los archivos con contenido "humano" (páginas, datos, README), extrae
 * el texto visible/relevante, lo trocea en fragmentos y escribe un único JSON:
 *   src/generated/tochtli-knowledge-base.json
 *
 * Se ejecuta automáticamente al arrancar `npm run dev` (desde chat-plugin.mjs)
 * y también manualmente con `npm run kb`.
 *
 * Nota sobre imágenes y PDFs:
 *  - De las imágenes se extrae el texto `alt`/descripciones que aparece en el
 *    código (información gratuita y local). El entendimiento visual profundo
 *    requeriría visión de Claude en tiempo de build (ver README de la guía).
 *  - Los PDFs se ingieren solo si `pdfjs-dist` está instalado (opcional).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_FILE = path.join(ROOT, "src/generated/tochtli-knowledge-base.json");

// Directorios/archivos con contenido relevante para el chatbot.
const CONTENT_TARGETS = [
  { path: "README.md", type: "md" },
  { path: "src/pages.ts", type: "code" },
  { path: "src/app", type: "dir", exts: [".tsx"] },
  { path: "src/contents", type: "dir", exts: [".tsx"] },
  { path: "src/consts", type: "dir", exts: [".ts", ".tsx"] },
];

const CHUNK_SIZE = 750; // caracteres aproximados por fragmento
const MIN_CHUNK = 40; // descarta fragmentos demasiado cortos

/** Recorre un directorio recursivamente devolviendo archivos con las extensiones dadas. */
function walk(dir, exts) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walk(full, exts));
    } else if (exts.some((e) => entry.name.endsWith(e))) {
      out.push(full);
    }
  }
  return out;
}

// Andamiaje muerto de Next.js (no forma parte del sitio real; su contenido está
// duplicado en contents/ y en la historia de Tochtli).
const EXCLUDE_RELPATHS = new Set(["src/app/page.tsx", "src/app/layout.tsx"]);

/** Archivos que son andamiaje/pruebas y no aportan conocimiento. */
function isIgnored(file) {
  const base = path.basename(file).toLowerCase();
  const rel = path.relative(ROOT, file).split(path.sep).join("/");
  if (EXCLUDE_RELPATHS.has(rel)) return true;
  return (
    base.startsWith("test") ||
    base === "index.ts" ||
    base === "index.tsx" ||
    base === "vite-env.d.ts"
  );
}

/** Decide si una cadena literal parece contenido humano (y no código/clases/URLs). */
function looksLikeContent(str) {
  const s = str.trim();
  if (s.length < 12) return false;
  if (/^https?:\/\//i.test(s) || s.includes("://")) return false; // URLs
  if (/^[@./]/.test(s)) return false; // rutas de import
  // Valores CSS/estilo: colores hex, rgba(), unidades px.
  if (/#[0-9a-f]{3,8}\b|\brgba?\(|\b\d+px\b/i.test(s)) return false;
  // Cadenas tipo Tailwind / CSS: todos los tokens en minúscula-con-guiones/dos-puntos.
  const words = s.split(/\s+/);
  if (words.every((w) => /^[a-z0-9:[\]#(),%/._-]+$/.test(w)) && words.some((w) => /[-:/]/.test(w))) {
    return false;
  }
  // Debe contener al menos una palabra real (>=3 letras): descarta datos de
  // rutas SVG, coordenadas, tokens y similares ("M4 6h16M4 12h16").
  if (!/[a-záéíóúñ]{3,}/i.test(s)) return false;
  // Debe tener al menos un espacio (frase) o parecer un nombre propio / título.
  if (!s.includes(" ") && !/^[A-ZÁÉÍÓÚÑ]/.test(s)) return false;
  return true;
}

/** Descarta cadenas que parecen código en lugar de prosa. */
function looksLikeCode(s) {
  if (/[{}=<>]/.test(s)) return true; // llaves, igualdades o etiquetas => es código
  return /=>|===|\breturn\b|\bconst\b|\bfunction\b|useState|useEffect|className|\bimport\b|\bexport\b/.test(
    s,
  );
}

/**
 * Extrae texto de un archivo .ts/.tsx mediante dos vías robustas:
 *  1) Literales de cadena con contenido humano (vía principal para datos:
 *     historia, miembros, diálogos, y para props como alt/lead/quotes).
 *  2) Nodos de texto JSX entre `>` y `<` — este patrón NUNCA captura etiquetas
 *     ni expresiones `{...}`, por lo que es inmune al ruido de atributos.
 */
function extractFromCode(src) {
  const noComments = src
    .replace(/\/\*[\s\S]*?\*\//g, " ") // comentarios de bloque
    .replace(/^\s*\/\/[^\n]*/gm, " ") // comentarios de línea
    .replace(/^\s*import\s.*$/gm, " "); // imports

  const pieces = [];

  // Vía 1: literales de cadena (dobles, simples y backticks).
  const stringRe = /"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g;
  for (const m of noComments.matchAll(stringRe)) {
    const raw = (m[1] ?? m[2] ?? m[3] ?? "")
      .replace(/\\n/g, " ")
      .replace(/\$\{[^}]*\}/g, " ") // interpolaciones de template
      .replace(/\s+/g, " ")
      .trim();
    if (looksLikeContent(raw) && !looksLikeCode(raw)) pieces.push(raw);
  }

  // Vía 2: nodos de texto JSX. `[^<>{}]+` excluye etiquetas y llaves por diseño.
  for (const m of noComments.matchAll(/>([^<>{}]+)</g)) {
    const text = m[1].replace(/\s+/g, " ").trim();
    if (text.length >= 12 && /[a-záéíóúñ]{3,}/i.test(text) && !looksLikeCode(text)) {
      pieces.push(text);
    }
  }

  // Deduplica preservando orden.
  return [...new Set(pieces)].join("\n");
}

/** Extrae texto de Markdown quitando la sintaxis más ruidosa. */
function extractFromMarkdown(src) {
  return src
    .replace(/```[\s\S]*?```/g, " ") // bloques de código
    .replace(/`[^`]*`/g, " ") // código en línea
    .replace(/^\s{0,3}[#>*\-|]+\s?/gm, "") // encabezados/listas/citas/tablas
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // enlaces -> texto
    .replace(/https?:\/\/\S+/g, " ") // URLs sueltas
    .replace(/^.*[│├└─]{1,}.*$/gm, " ") // árbol de directorios ASCII
    .replace(/[*_~`]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Intenta extraer texto de un PDF si pdfjs-dist está disponible (opcional). */
async function extractFromPdf(file) {
  try {
    const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
    const data = new Uint8Array(fs.readFileSync(file));
    const doc = await pdfjs.getDocument({ data, useWorkerFetch: false, isEvalSupported: false }).promise;
    let text = "";
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i);
      const content = await page.getTextContent();
      text += content.items.map((it) => it.str).join(" ") + "\n";
    }
    return text.replace(/\s+/g, " ").trim();
  } catch {
    return null; // pdfjs-dist no instalado o PDF ilegible: se omite silenciosamente.
  }
}

/** Etiqueta legible para citar la fuente de un fragmento. */
function labelFor(relPath) {
  const map = {
    "README.md": "Descripción general del proyecto (README)",
    "src/pages.ts": "Índice de páginas del sitio",
    "src/app/page.tsx": "Resumen del proyecto y Human Practices",
    "src/consts/tochtli-story-data.ts": "Historia de Tochtli (cómic)",
    "src/consts/teams-members.ts": "Miembros del equipo",
    "src/consts/attributions-sponsors.ts": "Atribuciones y patrocinadores",
  };
  if (map[relPath]) return map[relPath];
  if (relPath.includes("tochtli-story")) return "Historia interactiva de Tochtli";
  if (relPath.startsWith("src/consts/dialogues")) return "Diálogos de Tochtli";
  const name = path.basename(relPath).replace(/\.(tsx?|md)$/, "");
  const pretty = name
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return `Sección: ${pretty}`;
}

/** Trocea texto en fragmentos por oraciones, respetando un tamaño objetivo. */
function chunkText(text) {
  const clean = text.replace(/\r/g, "").replace(/[ \t]+\n/g, "\n").trim();
  const sentences = clean.split(/(?<=[.!?])\s+|\n{2,}/).map((s) => s.trim()).filter(Boolean);
  const chunks = [];
  let current = "";
  for (const sentence of sentences) {
    if ((current + " " + sentence).trim().length > CHUNK_SIZE && current) {
      chunks.push(current.trim());
      current = sentence;
    } else {
      current = (current ? current + " " : "") + sentence;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks.filter((c) => c.length >= MIN_CHUNK);
}

/**
 * Construye la base de conocimiento.
 * @param {{write?: boolean, quiet?: boolean}} opts
 * @returns {Promise<{chunks: object[], stats: object}>}
 */
export async function buildKnowledgeBase({ write = true, quiet = false } = {}) {
  const files = [];
  for (const target of CONTENT_TARGETS) {
    const abs = path.join(ROOT, target.path);
    if (target.type === "dir") {
      for (const f of walk(abs, target.exts)) if (!isIgnored(f)) files.push({ file: f, type: "code" });
    } else if (fs.existsSync(abs)) {
      files.push({ file: abs, type: target.type });
    }
  }

  // PDFs (opcional)
  const pdfDir = path.join(ROOT, "src/assets/pdf");
  if (fs.existsSync(pdfDir)) {
    for (const f of walk(pdfDir, [".pdf"])) if (!isIgnored(f)) files.push({ file: f, type: "pdf" });
  }

  const chunks = [];
  let pdfIngested = 0;
  for (const { file, type } of files) {
    const relPath = path.relative(ROOT, file).split(path.sep).join("/");
    let text = "";
    if (type === "md") text = extractFromMarkdown(fs.readFileSync(file, "utf8"));
    else if (type === "code") text = extractFromCode(fs.readFileSync(file, "utf8"));
    else if (type === "pdf") {
      const extracted = await extractFromPdf(file);
      if (extracted) {
        text = extracted;
        pdfIngested++;
      }
    }
    if (!text) continue;

    const source = labelFor(relPath);
    chunkText(text).forEach((chunkStr, i) => {
      chunks.push({ id: `${relPath}#${i}`, source, file: relPath, text: chunkStr });
    });
  }

  const stats = {
    files: files.length,
    chunks: chunks.length,
    pdfIngested,
    chars: chunks.reduce((n, c) => n + c.text.length, 0),
    generatedAt: new Date().toISOString(),
  };

  if (write) {
    fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
    fs.writeFileSync(OUT_FILE, JSON.stringify({ stats, chunks }, null, 2), "utf8");
  }
  if (!quiet) {
    console.log(
      `🐰 [Tochtli] Base de conocimiento: ${stats.chunks} fragmentos de ${stats.files} archivos` +
        (pdfIngested ? ` (${pdfIngested} PDF)` : "") +
        `, ~${Math.round(stats.chars / 1000)}k caracteres.`,
    );
  }
  return { chunks, stats };
}

export const KNOWLEDGE_BASE_PATH = OUT_FILE;

// Ejecución directa: `node tochtli/build-knowledge-base.mjs`
if (import.meta.url === `file://${process.argv[1]}`) {
  buildKnowledgeBase({ write: true }).catch((err) => {
    console.error("Error construyendo la base de conocimiento:", err);
    process.exit(1);
  });
}
