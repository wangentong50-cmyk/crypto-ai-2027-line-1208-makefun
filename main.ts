// One Bold Line: Crypto and AI Predictions for 2027 — make.fun entry.
// My call: agents become crypto's biggest users, paying each other in
// stablecoins for data and compute while humans just watch the ledger.
// Writes one original line (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `By late 2027, AI agents will hold their own wallets and pay each other in stablecoins for data and compute — and crypto's biggest users won't be humans at all.`;

// Local gate check before writing: the rules want a single line of
// 1-200 characters, so fail loudly instead of entering a bad file.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-200`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
const wordCount = LINE.split(/\s+/).length;
console.log(`Gate check passed: ${LINE.length} chars, ${wordCount} words.`);

// The prediction must name the year, the wallets and the twist.
for (const required of ["2027", "own wallets", "stablecoins"]) {
  if (!LINE.includes(required)) throw new Error(`prediction is missing ${required}`);
}
console.log("Prediction check passed: year, wallets, twist present.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one committed prediction, inside the 200-char gate.
