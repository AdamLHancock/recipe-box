// Asks for each part of a new recipe and writes recipes/<slug>.md. It never writes over a file that exists.
import { createInterface } from "node:readline";
import { existsSync, writeFileSync } from "node:fs";
import { isSlug, toSlug } from "../lib/slug.js";
import { formatRecipe } from "../lib/recipe-file.js";
import { checkRecipe } from "../lib/recipe-check.js";

// An async iterator reads piped input line by line without loss.
const lines = createInterface({ input: process.stdin })[Symbol.asyncIterator]();

async function ask(prompt) {
  process.stdout.write(prompt);
  const { value, done } = await lines.next();
  if (done) {
    console.error("\nInput stopped. No file written.");
    process.exit(1);
  }
  return value.trim();
}

async function askUntil(prompt, isValid, error) {
  for (;;) {
    const answer = await ask(prompt);
    if (isValid(answer)) return answer;
    console.log(error);
  }
}

// Asks for lines until an empty line.
async function askList(prompt) {
  const list = [];
  for (let answer; (answer = await ask(prompt(list.length + 1))); ) list.push(answer);
  return list;
}

console.log("New recipe. Press Enter on an empty optional question to skip it.\n");

const title = await askUntil("Title: ", Boolean, "The title is required.");
const suggested = toSlug(title);
let target;
for (;;) {
  const slug = (await ask(`Slug [${suggested}]: `)) || suggested;
  target = `recipes/${slug}.md`;
  if (!isSlug(slug)) console.log("Use lowercase letters, numbers and hyphens.");
  else if (existsSync(target)) console.log(`${target} exists. Use a different slug.`);
  else break;
}
const tags = (await ask("Tags, separated by commas: ")).split(",").map((tag) => tag.trim().toLowerCase()).filter(Boolean);
const servings = await askUntil("Servings: ", (answer) => /^\d*$/.test(answer), "Type a whole number, or press Enter to skip.");
const prep = await ask("Prep time: ");
const cook = await ask("Cook time: ");
const source = await ask("Source: ");

console.log("\nIngredients. Press Enter on all four questions to end a group.");
const ingredients = [];
let group = await ask("Group name (Enter for no groups): ");
const grouped = Boolean(group);
for (;;) {
  if (group) ingredients.push({ group });
  for (;;) {
    const qty = await ask("  qty: ");
    const unit = await ask("  unit: ");
    let item = await ask("  item: ");
    const note = await ask("  note: ");
    if (!qty && !unit && !item && !note) {
      if (ingredients.some((ingredient) => ingredient.item)) break;
      console.log("  Add at least one ingredient.");
      continue;
    }
    if (!item) item = await askUntil("  item (required): ", Boolean, "  The item is required.");
    ingredients.push(Object.fromEntries(Object.entries({ qty, unit, item, note }).filter(([, value]) => value)));
    console.log("  Next ingredient:");
  }
  if (!grouped || !(group = await ask("Next group name (Enter to go to the steps): "))) break;
}

console.log("\nSteps. Press Enter on an empty step to go to the notes.");
const steps = await askList((number) => `${number}. `);
console.log("\nNotes. Press Enter on an empty line to finish.");
const notes = await askList(() => "> ");

const recipe = { title, tags, servings, prep, cook, source, ingredients, steps, notes };
checkRecipe(recipe, target);
writeFileSync(target, formatRecipe(recipe), { flag: "wx" });
console.log(`\nMade ${target}.`);
process.exit(0);
