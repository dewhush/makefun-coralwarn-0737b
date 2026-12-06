import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export const SENTENCE =
  "Warning: no user-serviceable parts inside. You opened it 4 times; I have listed you as 'for parts, untested.'";

export function validate(sentence: string): void {
  if (sentence.length < 1 || sentence.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${sentence.length}`);
  }
  if (/[\r\n]/.test(sentence)) {
    throw new Error("entry must be a single line with no newline");
  }
  if (Buffer.from(sentence, "utf8").toString("utf8") !== sentence) {
    throw new Error("entry must be valid UTF-8");
  }
}

export function main(): void {
  validate(SENTENCE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");

  console.log(SENTENCE);
  console.log(`${SENTENCE.length} chars`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
