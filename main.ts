// Midnight Toast Recipe Contest entry (Node 22, standard library only):
// writes one short original toast recipe to /output/entry.txt.
// The gate takes UTF-8 text of 1 to 600 characters that is not only white
// space, and the judge reads exactly the bytes written, line ends included,
// so write no line end you do not mean to show.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Revision (run 21:08 WIB): the grader hands us a fresh /output, but a
// local run may point at a folder that does not exist yet, and the old
// code would crash on ENOENT instead of writing the recipe. Create the
// folder first so the write below always has somewhere to land.
mkdirSync(OUTPUT_DIR, { recursive: true });

const RECIPE = [
  'Midnight Honey-Butter Toast',
  '1 thick slice of white bread, 1 tbsp salted butter, 1 tbsp honey, a pinch of sea salt.',
  'Melt the butter in a pan over medium heat. Fry the bread 1 minute a side until golden and crisp at the edges. Move to a plate, drizzle the honey in a slow zigzag, and scatter the salt over the top. Eat warm, standing at the counter, before the honey drips.',
].join('\n');

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), RECIPE);
