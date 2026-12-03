// One Pound, One Perfect Banana Cake — a make.fun one-line entry program
// (Node 22, standard library only).
//
// The contest gate reads exactly one short line of text from /output/entry.txt;
// this program writes the entry line there. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// A pound cake in the strict sense — 454 g (1 lb) each of butter, sugar,
// eggs and flour, with a fifth pound of bananas — written as the recipe
// runs: method first, then the variations, then the tips. Each section is
// its own fragment so one step can be tuned without rewriting the rest.
const SECTIONS = [
  'ONE-POUND BANANA CAKE — Cream 454g (1 lb) soft butter with 454g (1 lb) sugar till pale, 5 min. ',
  'Beat in 454g (1 lb) eggs (about 8), one at a time. ',
  'Mash 454g (1 lb) very ripe bananas with 1 tsp vanilla; fold in, then fold in 454g (1 lb) self-raising flour and 1 tsp cinnamon till just combined. ',
  'Bake in a lined 23cm tin at 170°C (340°F) for 55-65 min, till a skewer comes out clean. ',
  'Cool 15 min, then turn out. ',
  'Variations: (1) fold in 100g dark chocolate chips and 50g chopped walnuts; (2) swirl 3 tbsp dulce de leche through the batter and add a cream-cheese glaze. ',
  'Tips: bananas must be black-speckled for real flavour; use room-temperature eggs so the batter never curdles; once the flour goes in, stir only till it vanishes — that is the secret to a moist crumb and an even rise.',
];

function recipe(): string {
  return SECTIONS.join('');
}

function plate(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), text + '\n', 'utf8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = recipe();
plate(outDir, line);
console.log(`wrote entry.txt (${line.length} chars)`);
