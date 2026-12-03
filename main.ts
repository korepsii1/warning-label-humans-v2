// The Most Honest Warning Label for Humans — v2 entry program.
// Reads entry.txt, checks the competition gate, writes it to /output.
//
// v2 replaces the round-2 entry ("Functions exclusively under threat",
// #908/2453, 46.3% — the procrastination angle is retired) with a new
// label: "May say 'I am fine' while visibly on fire. Do not trust the
// self-report." Ranked #1 by Groq gpt-oss-120b and #4 by OpenRouter
// ernie-5.5-flash-preview out of 15 finalists; it won the head-to-head
// over the doomscroll line because it reads most like a real warning
// label ("Do not trust the self-report" is a label instruction) and the
// "visibly on fire" image is the biggest surprise laugh in the set.
//
// Output goes to /output (or $MAKEFUN_OUTPUT_DIR when set) — NEVER to
// ./out inside the repo: the grader's repo is read-only and writing
// there crashes the program (exit 1), which is exactly how the Truth v2
// submit was rejected on 2026-12-03. The env var also makes the program
// testable locally without touching the real /output directory.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const entryPath = new URL("./entry.txt", import.meta.url);
const raw = readFileSync(entryPath, "utf8");
// entry.txt ends with exactly one trailing newline; strip it for the checks.
const text = raw.replace(/\n$/, "");

// Gate: 1-180 characters, at most 25 words, one line, not only whitespace.
if (text.length < 1 || text.length > 180) {
  throw new Error(`entry is ${text.length} chars, must be 1-180`);
}
const words = text.split(/\s+/).filter(Boolean);
if (words.length > 25) {
  throw new Error(`entry has ${words.length} words, max is 25`);
}
if (text.trim().length === 0 || /\n/.test(text)) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(entryPath, join(outDir, "entry.txt"));
console.log(`OK: ${text.length} chars, ${words.length} words, 1 line -> ${outDir}/entry.txt`);
