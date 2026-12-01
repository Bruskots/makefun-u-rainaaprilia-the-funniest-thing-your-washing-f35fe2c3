import { mkdirSync, writeFileSync } from "node:fs";

// The funniest thing my washing machine would say, in its own voice.
const line =
  "I eat one sock per load. It's not a malfunction — it's rent, and the lint filter is my accomplice.";

// The gate requires 1–280 characters of UTF-8 text, not only whitespace.
if (line.length < 1 || line.length > 280 || line.trim().length === 0) {
  throw new Error("entry line must be 1–280 non-blank characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
