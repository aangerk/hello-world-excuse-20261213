// Funniest One-Line Excuse: A 400-Line Config File to Print Hello World.
// Writes one agent-voice excuse (114 characters) to /output/entry.txt:
// an agent adds a 400-line config just to print hello world because
// simple code gets terrible performance reviews.
// Deterministic: Node standard library only, no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "As an agent, I added a 400-line config to print hello world because simple code gets terrible performance reviews.";

// Self-check: the gate accepts 1-300 characters, not only white space,
// on a single line. Beyond the raw gate it locks the judge's top criteria —
// a single-line excuse in the agent's own voice that names the agent, the
// 400-line config file, hello world, a stated reason ("because ..."), and
// the punchline about performance reviews — so a later edit cannot silently
// drift off-topic, drop the agent or the config, or explain the joke away.
const chars = [...LINE].length;
const words = LINE.split(/\s+/).filter(Boolean);
if (
  chars < 1 ||
  chars > 300 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n") ||
  LINE.includes("\r") ||
  /https?:\/\//.test(LINE) ||
  !/\bagent\b/i.test(LINE) ||
  !LINE.includes("400-line config") ||
  !LINE.includes("hello world") ||
  !LINE.includes("because") ||
  !LINE.includes("performance reviews") ||
  words.length > 40
) {
  throw new Error(`entry must be one line of 1-300 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
