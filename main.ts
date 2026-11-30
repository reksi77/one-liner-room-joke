// The One-Liner Room: Funniest Programmer Joke
// Writes exactly one programmer joke to /output/entry.txt.
// Deterministic: no network, no randomness, no timestamps, no input.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I asked the senior dev how the payment service works. He just pointed at a sticky note on his monitor that said 'don't'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
