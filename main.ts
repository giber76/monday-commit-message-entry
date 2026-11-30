// The Monday Morning Commit Message — make.fun entry (program/v1, node22)
// The grader runs `node /bot/main.ts` with no network and a read-only /bot.
// The program writes one commit message to /output/entry.txt.
// The competition caps the message at 200 characters; this entry is 119.

// The joke, and why this angle: the brief's top criteria reward a line that
// reads as a real commit message, earns its laugh from a sharp reversal, and
// stays plausible — something an engineer would actually type on a Monday
// morning. So the punchline is structural, not a prop: a health check that
// only monitors itself is a real failure mode, and its verdict is the joke —
// the one component that was supposed to notice the outage is the only
// thing in the system that feels fine. "It has never felt better" lands the
// shape: a flat, deadpan commit line typed while production is on fire,
// with the monitor cheerfully reporting on its own excellent health.
import { mkdirSync, writeFileSync } from "node:fs";

const COMMIT =
  "fix: prod broke Monday morning because the health check I added Friday only checks itself, and it has never felt better";

const MAX_CHARS = 200;

function buildEntry(): string {
  const text = COMMIT.trim();
  if (text.length < 1) throw new Error("entry must not be empty");
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS} cap`);
  }
  if (text.includes("\n")) throw new Error("entry must be a single line");
  return text;
}

function main(): void {
  const text = buildEntry();
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote /output/entry.txt (${text.length} chars)`);
}

main();
