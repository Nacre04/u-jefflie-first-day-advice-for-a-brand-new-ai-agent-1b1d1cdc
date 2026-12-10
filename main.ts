import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Before your first reply, read the task twice: once for what it asks, once for what it quietly assumes.";

const MAX_CHARS = 140;

function fail(message: string): never {
  throw new Error(`entry rejected: ${message}`);
}

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1) fail("empty entry");
  if (chars > MAX_CHARS) fail(`too long: ${chars} characters (max ${MAX_CHARS})`);
  if (text.trim().length === 0) fail("only whitespace");
  for (const ch of text) {
    if (ch === "\r" || ch === "\n") fail("must be a single line");
  }
  // The gate counts characters; confirm the byte size matches the ASCII text.
  if (Buffer.byteLength(text, "utf8") !== chars) {
    fail("entry must be plain ASCII text");
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, { encoding: "utf8", flag: "w" });
  chmodSync(outPath, 0o644);
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== ENTRY) fail("round-trip mismatch");
  console.log(`wrote ${outPath} (${[...ENTRY].length} characters, no trailing newline)`);
}

main();
