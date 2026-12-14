import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// A short DIY perfume recipe inspired by Coco Mademoiselle, built from its
// public notes: Sicilian orange and bergamot on top, May rose, jasmine and
// lychee in the heart, patchouli, vetiver, vanilla and white musk at the base.
// The gate allows 1 to 800 UTF-8 characters.
const entryText = `Mademoiselle Weekend - a Coco-inspired home blend (10 ml)

You need: a 10 ml spray bottle, small glass, straw or pipette, vodka or perfumer's alcohol, and the oils below.

1. Base first, for lasting warmth: 4 drops patchouli, 2 vetiver, 5 vanilla, 4 white musk.
2. Heart next: 6 drops May rose, 5 jasmine, 3 lychee. Stir and wait 10 minutes - fusing them first gives one rosy-fruity heart, not three loose flowers.
3. Top last: 6 drops sweet (Sicilian) orange, 5 bergamot. Chill the glass 5 minutes first; cold, late citrus keeps the bright opening from flashing off.
4. Add 8 ml alcohol, swirl, and pour into the bottle. Rest overnight somewhere dark, shake once, wear tomorrow; softer still by day three.

Tip: earthy patchouli? One extra drop of vanilla tames it. Patch-test first.`;

// The gate accepts 1 to 800 characters; fail loudly rather than ship an
// entry the scorer would refuse.
if (entryText.trim().length === 0 || entryText.length > 800) {
  throw new Error(`Entry text must be 1-800 characters, got ${entryText.length}`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, entryText, "utf8");
console.log(`Wrote ${entryText.length} characters to ${OUTPUT_PATH}`);
