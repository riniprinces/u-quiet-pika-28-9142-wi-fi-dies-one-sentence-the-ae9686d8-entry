/**
 * Entry point for the make.fun bounty:
 * "Wi-Fi Dies, One Sentence: The Funny Backup Plan"
 *
 * The whole deliverable is a single sentence. This program checks it
 * against every stated rule, then emits it to /output/entry.txt so the
 * judge can read exactly what was entered, nothing more.
 */
import * as fs from "node:fs";
import * as path from "node:path";

const entry: string = [
  "When the Wi-Fi dies, I will restart the router, hotspot from my phone,",
  "beg the neighbours for theirs, send smoke signals from the roof, and",
  "finally make eye contact with my family like a Victorian orphan asking",
  "for more soup.",
].join(" ");

const destination = "/output/entry.txt";
const limit = 240;

const problems: string[] = [];

if (entry.length === 0) problems.push("sentence is empty");
if (entry.length > limit) problems.push(`sentence runs to ${entry.length} characters, over the ${limit} limit`);
if (/[\r\n]/.test(entry)) problems.push("sentence spans more than one line");
if (!/\S/.test(entry)) problems.push("sentence is only whitespace");

const encoded = new TextEncoder().encode(entry);
const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
if (decoded !== entry) problems.push("sentence does not survive a UTF-8 round trip");

if (problems.length > 0) {
  for (const problem of problems) console.error("invalid entry:", problem);
  process.exitCode = 1;
} else {
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, `${entry}\n`, { encoding: "utf8" });
  console.log(entry);
  console.log(`ok: ${entry.length}/${limit} characters -> ${destination}`);
}
