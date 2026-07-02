/**
 * Recuperación léxica (BM25) en JavaScript puro — sin dependencias ni modelos.
 *
 * Se usa tanto para indexar los fragmentos de la base de conocimiento como para
 * buscar los más relevantes ante una pregunta. Es la "R" (retrieval) del RAG:
 * la generación con Claude Haiku vive en chat-plugin.mjs.
 *
 * Para un corpus pequeño y fijo (una wiki) BM25 es rápido, determinista y no
 * requiere descargar nada. Si en el futuro se quiere búsqueda semántica, este es
 * el único módulo que habría que sustituir (por embeddings + coseno).
 */

// Palabras vacías en español e inglés — no aportan a la relevancia.
const STOPWORDS = new Set(
  (
    "de la que el en y a los las del se un por con no una su para es al lo como mas " +
    "pero sus le ya o este si porque esta entre cuando muy sin sobre tambien me hasta " +
    "hay donde quien desde todo nos durante todos uno les ni contra otros ese eso ante " +
    "ellos e esto mi antes algunos que unos yo otro otras otra el tanto esa estos mucho " +
    "quienes nada muchos cual poco ella estar estas algunas algo nosotros " +
    "the of to and a in is it you that he was for on are with as his they be at one have " +
    "this from or had by hot but some what there we can out other were all your when up " +
    "use word how said an each she which do their time if will way about many then them " +
    "these so"
  )
    .split(/\s+/)
    .filter(Boolean),
);

/** Normaliza: minúsculas, sin acentos, separando por caracteres no alfanuméricos. */
export function tokenize(text) {
  return String(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // quita acentos (marcas combinantes)
    .replace(/[^a-z0-9\s]/gi, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !STOPWORDS.has(t));
}

/**
 * Construye un índice BM25 a partir de los fragmentos.
 * @param {{id:string, source:string, file:string, text:string}[]} chunks
 */
export function buildIndex(chunks) {
  const docs = chunks.map((chunk) => {
    const tokens = tokenize(chunk.text);
    const tf = new Map();
    for (const tok of tokens) tf.set(tok, (tf.get(tok) || 0) + 1);
    return { chunk, tf, length: tokens.length };
  });

  const df = new Map();
  for (const doc of docs) {
    for (const term of doc.tf.keys()) df.set(term, (df.get(term) || 0) + 1);
  }

  const totalLength = docs.reduce((sum, d) => sum + d.length, 0);
  const avgdl = docs.length ? totalLength / docs.length : 0;

  return { docs, df, avgdl, N: docs.length };
}

/**
 * Busca los fragmentos más relevantes para una consulta.
 * @returns {{id, source, file, text, score}[]}
 */
export function search(index, query, { k = 10, charBudget = 7000 } = {}) {
  const { docs, df, avgdl, N } = index;
  if (!N) return [];

  const k1 = 1.5;
  const b = 0.75;
  const queryTerms = [...new Set(tokenize(query))];

  const scored = docs.map((doc) => {
    let score = 0;
    for (const term of queryTerms) {
      const f = doc.tf.get(term);
      if (!f) continue;
      const n = df.get(term) || 0;
      const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
      const denom = f + k1 * (1 - b + (b * doc.length) / (avgdl || 1));
      score += idf * ((f * (k1 + 1)) / denom);
    }
    return { chunk: doc.chunk, score };
  });

  const ranked = scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);

  // Respeta un presupuesto de caracteres para no inflar el contexto del modelo.
  const selected = [];
  let used = 0;
  for (const { chunk, score } of ranked) {
    if (used + chunk.text.length > charBudget && selected.length > 0) break;
    selected.push({ ...chunk, score });
    used += chunk.text.length;
  }
  return selected;
}
