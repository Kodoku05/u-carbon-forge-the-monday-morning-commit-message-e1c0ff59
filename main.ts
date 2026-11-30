import { mkdirSync, writeFileSync } from "node:fs";

const entry = "fix: Monday production rejected every login after weekend cleanup expired its own service account first.";

// Criterion 1 is explicit; the cleanup job's self-expiring account supplies the plausible reversal.
if (entry.length < 1 || entry.length > 200) throw new Error("Entry length is outside the allowed range");
if (/[\r\n]/u.test(entry)) throw new Error("Entry must be a single line");
if (!entry.endsWith(".") || entry.slice(0, -1).includes(".")) throw new Error("Entry must end with exactly one terminal period");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
