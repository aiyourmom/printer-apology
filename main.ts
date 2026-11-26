import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const TEXT =
  "Sorry your wedding photos came out black and white. The colour cartridge left in 2019 and never wrote back.";

function main() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const text = TEXT.trim();
  if (text.length < 1 || text.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${text.length}`);
  }
  if (!/[A-Za-z0-9]/.test(text)) {
    throw new Error("entry must contain at least one word character");
  }
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("entry must not contain control characters");
  }
  if (text.split("\n").length !== 1) {
    throw new Error("entry must be a single line");
  }
  writeFileSync(`${outDir}/entry.txt`, text, "utf8");
  const roundTrip = readFileSync(`${outDir}/entry.txt`, "utf8");
  if (roundTrip !== text) {
    throw new Error("entry.txt round-trip mismatch");
  }
  console.log(`saved ${text.length} characters to entry.txt`);
}

main();
