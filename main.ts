import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, a real autocorrect slip in an office email: the analysis became something else entirely. 76 chars. Gate: 1-199 chars, single line, no trailing newline.
// The slip itself: "analysis" autocorrected to "anal sex" — the email still reads as a normal work request, which is why it lands.
const AUTOCORRECT_FAIL =
  "The anal sex is due Friday, please send it to my inbox by noon, thanks, Dave";

function gate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 199) {
    throw new Error(`entry.txt must hold 1-199 characters, got ${trimmed.length}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return trimmed;
}

const entry = gate(AUTOCORRECT_FAIL);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`entry.txt: ${entry.length} characters`);
