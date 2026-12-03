import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("../scripts/new-recipe.js", import.meta.url));
const template = readFileSync(new URL("../templates/recipe.md", import.meta.url), "utf8");
let dir;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "recipe-box-"));
  mkdirSync(join(dir, "recipes"));
});

const run = (...args) => spawnSync(process.execPath, [script, ...args], { cwd: dir, encoding: "utf8" });

test("makes the recipe file from the template", () => {
  assert.equal(run("leek-soup").status, 0);
  assert.equal(readFileSync(join(dir, "recipes/leek-soup.md"), "utf8"), template);
});

test("does not write over a file that exists", () => {
  writeFileSync(join(dir, "recipes/leek-soup.md"), "my recipe");
  const result = run("leek-soup");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /recipes\/leek-soup\.md/);
  assert.equal(readFileSync(join(dir, "recipes/leek-soup.md"), "utf8"), "my recipe");
});

test("stops if the slug is missing", () => {
  assert.equal(run().status, 1);
});

test("stops if the slug is not lowercase letters, numbers and hyphens", () => {
  for (const slug of ["../escape", "Leek Soup", "leek_soup"]) assert.equal(run(slug).status, 1, slug);
});
