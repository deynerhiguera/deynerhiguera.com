import { knowledge, overviewId, type Chunk } from "./knowledge.ts";

const stopWords = new Set(
  (
    "a an and are as at be by can did do does for from has have he her his how i in is it me my of on or she " +
    "the their them they this to was what when where which who with you your deyner higuera " +
    "al como con cual cuales cuando de del donde el en es esta ha han la las lo los me mi para por que " +
    "quien se son su sus tiene un una y"
  ).split(" "),
);

export function tokenize(text: string): string[] {
  return (
    text
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase()
      // Keeps names such as "c#", ".net" and "next.js" whole.
      .match(/\.?[a-z0-9]+(?:\.[a-z0-9]+)*#?/g)
      ?.filter((token) => !stopWords.has(token)) ?? []
  );
}

const k1 = 1.2;
const b = 0.75;

/**
 * BM25 keyword ranking. The corpus is a few pages, so this needs no embedding
 * service. The overview is always included, so broad questions have context.
 */
export function retrieve(question: string, limit = 5, corpus: Chunk[] = knowledge): Chunk[] {
  const documents = corpus.map((chunk) => ({ chunk, tokens: tokenize(chunk.search) }));
  const averageLength =
    documents.reduce((sum, document) => sum + document.tokens.length, 0) / documents.length;

  const scores = new Map<Chunk, number>();
  for (const term of new Set(tokenize(question))) {
    const matches = documents
      .map((document) => ({
        ...document,
        frequency: document.tokens.filter((token) => token === term).length,
      }))
      .filter((document) => document.frequency > 0);
    const rarity = Math.log(1 + (documents.length - matches.length + 0.5) / (matches.length + 0.5));

    for (const { chunk, tokens, frequency } of matches) {
      const length = 1 - b + (b * tokens.length) / averageLength;
      const score = rarity * ((frequency * (k1 + 1)) / (frequency + k1 * length));
      scores.set(chunk, (scores.get(chunk) ?? 0) + score);
    }
  }

  const ranked = [...scores].sort((x, y) => y[1] - x[1]).map(([chunk]) => chunk);
  // Nothing matched: send everything rather than answer without context.
  if (ranked.length === 0) return corpus;

  const overview = corpus.filter((chunk) => chunk.id === overviewId);
  return [...overview, ...ranked.filter((chunk) => chunk.id !== overviewId)].slice(0, limit);
}
