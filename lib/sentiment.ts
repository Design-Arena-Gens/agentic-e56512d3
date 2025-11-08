export type Sentiment = "positive" | "neutral" | "negative";

const POSITIVE = ["record", "beats", "surge", "growth", "rises", "expands", "upgrade", "profit", "strong"];
const NEGATIVE = ["falls", "decline", "loss", "downgrade", "fraud", "probe", "penalty", "debt", "weak"];

export function analyzeSentiment(text: string): Sentiment {
  const t = text.toLowerCase();
  const pos = POSITIVE.some((k) => t.includes(k));
  const neg = NEGATIVE.some((k) => t.includes(k));
  if (pos && !neg) return "positive";
  if (neg && !pos) return "negative";
  return "neutral";
}
