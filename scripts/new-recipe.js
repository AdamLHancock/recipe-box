// Makes recipes/<slug>.md from templates/recipe.md. It never writes over a file that exists.
import { copyFileSync, constants } from "node:fs";
import { isSlug } from "../lib/slug.js";

const slug = process.argv[2];
if (!slug || !isSlug(slug)) {
  console.error('Usage: npm run new -- <slug>. Use lowercase letters, numbers and hyphens, for example "leek-soup".');
  process.exit(1);
}

const target = `recipes/${slug}.md`;
try {
  // COPYFILE_EXCL makes the copy fail if the target exists.
  copyFileSync(new URL("../templates/recipe.md", import.meta.url), target, constants.COPYFILE_EXCL);
} catch (error) {
  if (error.code !== "EEXIST") throw error;
  console.error(`${target} exists. Use a different slug.`);
  process.exit(1);
}
console.log(`Made ${target}. Fill in the fields, the steps and the notes.`);
