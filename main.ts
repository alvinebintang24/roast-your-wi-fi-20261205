// One Line, No Mercy: Roast Your Wi-Fi — make.fun entry.
// A small deterministic program: writes one line roasting the Wi-Fi
// network that keeps betraying its owner — full bars, zero internet — to
// /output/entry.txt. No network, no randomness, no dependencies.
// Final text (98 chars, Hermes pick A, 6 Dec 2026): full bars, zero
// internet — the only thing in the house that lies with confidence.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My Wi-Fi has full bars and zero internet — the only thing in my house that lies with confidence.";

// Validation guard: the line must be one line, 1–180 chars, with no
// leading/trailing whitespace, before anything is written — the gate
// rejects anything outside that range.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(
    `ENTRY must be 1–180 chars, got ${ENTRY.length} chars.`,
  );
}
if (/\n/.test(ENTRY)) {
  throw new Error("ENTRY must be a single line.");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not have leading or trailing whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
