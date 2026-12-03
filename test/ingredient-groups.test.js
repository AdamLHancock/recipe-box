import { test } from "node:test";
import assert from "node:assert/strict";
import { groupIngredients } from "../lib/ingredient-groups.js";

const leeks = { qty: "2", item: "leeks" };
const salt = { item: "salt" };
const stock = { item: "stock" };

test("a list without groups gives one group without a name", () => {
  assert.deepEqual(groupIngredients([leeks, salt]), [{ name: null, items: [leeks, salt] }]);
});

test("a group line starts a new group", () => {
  assert.deepEqual(groupIngredients([{ group: "Base" }, leeks, { group: "Finish" }, salt]), [
    { name: "Base", items: [leeks] },
    { name: "Finish", items: [salt] },
  ]);
});

test("ingredients before the first group line go in a group without a name", () => {
  assert.deepEqual(groupIngredients([stock, { group: "Base" }, leeks]), [
    { name: null, items: [stock] },
    { name: "Base", items: [leeks] },
  ]);
});
