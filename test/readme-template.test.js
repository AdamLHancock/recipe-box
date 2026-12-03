import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("the README has the same recipe template as templates/recipe.md", () => {
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  const template = readFileSync(new URL("../templates/recipe.md", import.meta.url), "utf8");
  assert.ok(readme.includes(template));
});
