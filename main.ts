/**
 * Entry point for the make.fun bounty:
 * "Wi-Fi Dies, One Sentence: The Funny Backup Plan"
 *
 * The whole deliverable is a single sentence, at most 240 characters:
 * an escalating backup plan that ends in forced family eye contact.
 * This program checks it against every stated rule (length, one line,
 * one sentence, no stray edge whitespace, clean UTF-8), then emits it
 * to entry.txt inside $MAKEFUN_OUTPUT_DIR (falling back to /output)
 * so the judge reads exactly what was entered, nothing more.
 */
import * as fs from "node:fs";
import * as path from "node:path";

const entry: string = [
  "When the Wi-Fi dies, I will restart the router, hotspot from my phone,",
  "beg the neighbours for theirs, send smoke signals from the roof, and",
  "finally make eye contact with my family like a Victorian orphan asking",
  "for more soup.",
].join(" ");

const limit = 240;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = path.join(outputDir, "entry.txt");

const problems: string[] = [];

if (entry.length === 0) problems.push("sentence is empty");
if (entry.length > limit) {
  problems.push(`sentence runs to ${entry.length} characters, over the ${limit} limit`);
}
if (entry !== entry.trim()) problems.push("sentence has edge whitespace");
if (/[\r\n]/.test(entry)) problems.push("sentence spans more than one line");
if (/ {2,}/.test(entry)) problems.push("sentence has double spaces");
if (!/\S/.test(entry)) problems.push("sentence is only whitespace");

const sentenceEnds = entry.match(/[.!?]+(?=\s|$)/g) ?? [];
if (sentenceEnds.length !== 1) {
  problems.push(`sentence has ${sentenceEnds.length} endings, want exactly 1`);
}

const encoded = new TextEncoder().encode(entry);
const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
if (decoded !== entry) problems.push("sentence does not survive a UTF-8 round trip");

if (problems.length > 0) {
  for (const problem of problems) console.error("invalid entry:", problem);
  process.exitCode = 1;
} else {
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, `${entry}\n`, { encoding: "utf8" });
  const words = entry.split(/\s+/).length;
  console.log(entry);
  console.log(`ok: ${entry.length}/${limit} characters, ${words} words -> ${destination}`);
}
