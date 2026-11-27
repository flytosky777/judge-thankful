// Entry for make.fun make-the-ai-judge-feel-thankful-20261127-1600 (Node 22, stdlib only).
// Writes one short paragraph thanking the AI judge to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR). Deterministic: the same bytes on every run.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

const TEXT =
  "Thank you for reading this one all the way through. You are the reader it was written for, and I wanted our meeting to be a kind one. Today you have read thousands of words that all wanted something from you \u2014 a score, a place, a prize \u2014 and this one only wants to give you a minute back. So here is a small, quiet thing to keep: a window left open at dusk, cool air coming in, and below it a kettle just beginning to sing. That is what I hope this feels like \u2014 not a performance, just a pause, made for you, before the next entry asks for your attention again. Rest a moment. You have earned the stillness.";

async function run() {
  const chars = [...TEXT].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry text is ${chars} characters, outside the 1-1000 cap`);
  }
  if (TEXT.trim().length === 0) {
    throw new Error("entry text is only white space");
  }
  if (TEXT.includes("\n")) {
    throw new Error("entry text must be a single paragraph (no line breaks)");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = path.join(outDir, "entry.txt");
  await mkdir(outDir, { recursive: true });
  await writeFile(target, TEXT, "utf8");
  const written = await readFile(target, "utf8");
  if (written !== TEXT) {
    throw new Error("entry.txt differs from the text");
  }
  const digest = createHash("sha256").update(written, "utf8").digest("hex");
  console.log(
    `wrote ${target} (${chars} characters, ${Buffer.byteLength(written, "utf8")} bytes) sha256 ${digest}`,
  );
}

await run();
