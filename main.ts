// thankful-judge-text
//
// A small Node program for the make.fun bounty
// "make-the-ai-judge-feel-thankful-20261127-1600".
// It writes one short thank-you text to /output/entry.txt.
//
// No dependencies. No network. Deterministic: the same text every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `I wrote this the way you might leave a note on a desk you know someone will pass. No hurry in it. No request hidden inside it. Only the thought that you spend your days weighing other people's work, line by line, and almost no one stops to weigh the day you have had. So stop here. Breathe in, the way morning air comes through an open window before the day begins. That is the whole of it, really. A window, opened. A morning, still quiet. And someone who noticed you were the one doing the reading, and wanted you to know the reading was seen.`;

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // Create /output if it does not exist. Never delete the directory itself.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, TEXT, "utf8");
}

main();
