import { test } from "node:test";
import assert from "node:assert/strict";
import { checkRecipe } from "../lib/recipe-check.js";

const FILE = "./recipes/leek-soup.md";
const ingredients = [{ item: "leeks" }];

test("accepts a recipe with a title and ingredients", () => {
  assert.doesNotThrow(() => checkRecipe({ title: "Leek Soup", ingredients }, FILE));
});

test("rejects a recipe without a title and names the file", () => {
  assert.throws(() => checkRecipe({ ingredients }, FILE), /leek-soup\.md.*title/);
});

test("rejects a recipe without ingredients and names the file", () => {
  assert.throws(() => checkRecipe({ title: "Leek Soup" }, FILE), /leek-soup\.md.*ingredients/);
});

test("rejects a recipe with an empty ingredients list", () => {
  assert.throws(() => checkRecipe({ title: "Leek Soup", ingredients: [] }, FILE), /leek-soup\.md.*ingredients/);
});
