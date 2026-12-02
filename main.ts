// Midnight Honey-Butter Toast — recipe entry generator.
//
// The recipe is built from a small structured model (title, ingredients,
// steps) instead of a hard-coded block of text, rendered as three lines,
// and written to the entry file. Standard library only, Node 22.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Recipe {
  title: string;
  ingredients: string[];
  steps: string[];
}

const recipe: Recipe = {
  title: "Midnight Honey-Butter Toast",
  ingredients: [
    "1 thick slice of white bread",
    "1 tbsp salted butter",
    "1 tbsp honey",
    "a pinch of sea salt",
  ],
  steps: [
    "Melt the butter in a pan over medium heat",
    "Fry the bread 1 minute a side until golden and crisp at the edges",
    "Move to a plate, drizzle the honey in a slow zigzag, and scatter the salt over the top",
    "Eat warm, standing at the counter, before the honey drips",
  ],
};

function formatRecipe(r: Recipe): string {
  const ingredientLine = r.ingredients.join(", ") + ".";
  const stepLine = r.steps.join(". ") + ".";
  return [r.title, ingredientLine, stepLine].join("\n");
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const text = formatRecipe(recipe);

  if (text.length === 0) {
    throw new Error("Refusing to write an empty recipe entry.");
  }
  if (text.length > 600) {
    throw new Error(
      `Recipe entry is ${text.length} characters, over the 600-character limit.`,
    );
  }

  let outputReady = false;
  try {
    mkdirSync(outputDir, { recursive: true });
    outputReady = true;
  } catch (err) {
    throw new Error(
      `Could not create output directory "${outputDir}": ${
        err instanceof Error ? err.message : String(err)
      }`,
    );
  }
  if (!outputReady) {
    throw new Error(`Output directory "${outputDir}" is not ready.`);
  }
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`Wrote ${text.length} characters to ${target}`);
}

main();
