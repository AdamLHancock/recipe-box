import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import matter from "gray-matter";
import { formatRecipe } from "../lib/recipe-file.js";

test("writes the leek soup example exactly as in the recipe file", () => {
  const recipe = {
    title: "Leek Soup", tags: ["soup", "weeknight"], servings: "4", prep: "20 min", cook: "40 min", source: "Grandma",
    ingredients: [
      { group: "Base" },
      { qty: "2", item: "leeks", note: "sliced" },
      { qty: "1/2", unit: "cup", item: "cream" },
      { item: "salt", note: "to taste" },
    ],
    steps: ["Cook the leeks in butter for 10 minutes.", "Add the stock."],
    notes: ["This soup freezes well."],
  };
  assert.equal(formatRecipe(recipe), readFileSync(new URL("../recipes/leek-soup.md", import.meta.url), "utf8"));
});

test("quotes text that YAML would change or reject", () => {
  const tricky = ["20 min", "1e5", "0x1F", "2026-01-01", 'salt, "flaky"', "a: b", "{x}", "#1", "yes", "null", "2", "Mum's"];
  const file = formatRecipe({ title: "Tom's: Best", tags: tricky, ingredients: tricky.map((item) => ({ item, note: item })) });
  const { data } = matter(file);
  assert.equal(data.title, "Tom's: Best");
  assert.deepEqual(data.tags, tricky);
  assert.deepEqual(data.ingredients, tricky.map((item) => ({ item, note: item })));
});

test("leaves out empty optional fields and the notes heading", () => {
  const file = formatRecipe({ title: "Toast", ingredients: [{ item: "bread" }] });
  assert.equal(file, "---\ntitle: Toast\ningredients:\n  - { item: bread }\n---\n");
});
