import type { ChatbotFaqItem } from "@/lib/chatbot-types";

function normalize(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[?!.,;:]+$/g, "");
}

function tokenize(s: string): string[] {
  return normalize(s)
    .split(/\s+/)
    .filter((w) => w.length > 1);
}

/**
 * Exact question match → substring of question in user text → keyword score.
 */
export function findBestFaqMatch(userInput: string, items: ChatbotFaqItem[]): ChatbotFaqItem | null {
  const raw = userInput.trim();
  if (!raw) return null;

  const n = normalize(raw);
  const tokens = new Set(tokenize(raw));

  let best: ChatbotFaqItem | null = null;
  let bestScore = 0;

  for (const item of items) {
    const qn = normalize(item.question);
    if (n === qn) {
      return item;
    }
  }

  for (const item of items) {
    const qn = normalize(item.question);
    if (n.includes(qn) || qn.includes(n)) {
      return item;
    }
  }

  for (const item of items) {
    let score = 0;
    for (const kw of item.keywords) {
      const kn = kw.toLowerCase();
      if (n.includes(kn)) score += 3;
      else if (tokens.has(kn)) score += 2;
      else {
        for (const t of tokens) {
          if (t.includes(kn) || kn.includes(t)) score += 1;
        }
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  if (bestScore >= 2) return best;
  return null;
}
