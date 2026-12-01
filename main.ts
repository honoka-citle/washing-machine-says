// Entry for make.fun "The Funniest Thing Your Washing Machine Would Say".
//
// One short first-person line, at most 280 characters, in the washing
// machine's own voice. It has washed the same three outfits for a
// decade, it knows about the one red sock, and it has feelings about
// the unbalanced loads at midnight.
//
// The program writes the line to /output/entry.txt as UTF-8 text.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output, so a local run is:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself, from a machine that has seen things. Wet things.
const line =
  "I've washed the same three 'going out' shirts for ten years, so from one professional to another: the date went fine, the shirt and I are just tired of pretending it's new.";

// The grader reads /output; a local run may point elsewhere instead.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Write the line verbatim so every run is byte-identical, on a
// perfectly balanced load, with no midnight thumping.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, line, "utf8");
