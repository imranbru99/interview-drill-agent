export const SEEDED_PROMPT = "Write a function that adds two whole numbers.";
export const SEEDED_REQUIRED = ["function", "return"];
export const SEEDED_ANSWER = ["function add(left, right) {", "  const total = left + right;", "}"].join("\n");
export const SEEDED_MISSING = "return";
export const SEEDED_LINE = "Missing: return";
export const DRILL_OFF_MESSAGE = "drillEnabled is off. Stored lines were left as filed.";

const WORD = /^[a-z][a-z0-9]{0,24}$/;

export function parseRequiredWords(raw: string) {
  const seen = new Set<string>();
  const words: string[] = [];
  for (const part of raw.split(/[^a-zA-Z0-9]+/)) {
    const word = part.trim().toLowerCase();
    if (!word || !WORD.test(word) || seen.has(word)) continue;
    seen.add(word);
    words.push(word);
  }
  return words;
}

export function wholeTokens(text: string) {
  return new Set(text.toLowerCase().match(/[a-z0-9]+/g) ?? []);
}

export function missingWords(answer: string, required: string[]) {
  const tokens = wholeTokens(answer);
  return required.map((word) => word.trim().toLowerCase()).filter((word) => word && !tokens.has(word));
}

export function formatMissing(missing: string[]) {
  return missing.join(", ");
}

export function filingLine(missing: string[]) {
  return missing.length ? `Missing: ${missing.join(", ")}` : "Missing: none";
}

export function splitMissing(value: string) {
  return value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}
