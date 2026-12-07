import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your repo has utils-final-v2, a TODO from 2021 still marked urgent, and tests that only pass on your laptop — not legacy code, just archaeology with a deploy button.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
} catch {
  // Local runs may not have a writable /output; the grader provides it.
}
console.log(line);
