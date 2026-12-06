// rice-cooker-03 — the cooker's one line, finally said out loud.
//
// The measuring cup vanished years ago and nobody ever replaced it.
// Since then every pot has been poured by eye, and every pot that
// comes out wrong is somehow still the cooker's fault. Tonight the
// machine on the counter gets its say: one line, one old grudge,
// the blame landing on the very last words.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const GATE_MIN = 1;
const GATE_MAX = 140;

const entry = {
  text: "You lost my measuring cup in 2019, so every pot since has been a guess — and somehow still my fault.",
  file: "entry.txt",
};

function checkGate(line: string): void {
  const chars = [...line].length;
  if (line.trim().length === 0) {
    throw new Error("entry line is blank");
  }
  if (chars < GATE_MIN || chars > GATE_MAX) {
    throw new Error(
      `entry line is ${chars} chars, outside ${GATE_MIN}–${GATE_MAX}`,
    );
  }
}

function resolveOutputDir(): string {
  const here = fileURLToPath(new URL(".", import.meta.url));
  const given = process.env.MAKEFUN_OUTPUT_DIR;
  if (!given) {
    return "/output";
  }
  return isAbsolute(given) ? given : resolve(here, given);
}

function writeEntry(): string {
  checkGate(entry.text);
  const dir = resolveOutputDir();
  const target = join(dir, entry.file);
  mkdirSync(dir, { recursive: true });
  writeFileSync(target, entry.text, { encoding: "utf8" });
  return target;
}

const written = writeEntry();
console.log(`wrote ${written} (${[...entry.text].length} chars)`);
