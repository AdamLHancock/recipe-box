import { test } from "node:test";
import assert from "node:assert/strict";
import { filterRecipes } from "../lib/search-filter.js";

const soup = { title: "Leek Soup", url: "/recipes/leek-soup/", ingredients: ["leeks", "cream", "salt"] };
const cake = { title: "Apple Cake", url: "/recipes/apple-cake/", ingredients: ["apples", "flour"] };
const entries = [soup, cake];

test("a title match shows the recipe", () => {
  assert.deepEqual(filterRecipes(entries, "soup"), [soup]);
});

test("an ingredient match shows the recipe", () => {
  assert.deepEqual(filterRecipes(entries, "flour"), [cake]);
});

test("the match ignores letter case", () => {
  assert.deepEqual(filterRecipes(entries, "LEEK"), [soup]);
});

test("empty text shows all recipes", () => {
  assert.deepEqual(filterRecipes(entries, "  "), entries);
});

test("text with no match shows no recipes", () => {
  assert.deepEqual(filterRecipes(entries, "chocolate"), []);
});
