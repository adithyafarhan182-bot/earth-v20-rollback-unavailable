// Planet Earth v2.0 — one-line patch note entry.
// Writes the single changelog line to /output/entry.txt for the gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Known issue: sea level continues to rise in v2.0; rollback unavailable — the only backups were stored on the ice caps.";

// Gate self-check: one line, 1–180 characters, not only whitespace.
if (entry.includes("\n") || entry.trim().length === 0 || entry.length > 180) {
  throw new Error(`entry fails the gate: ${entry.length} chars`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry + "\n", "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
