import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("../scripts/add-recipe.js", import.meta.url));
let dir;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "recipe-box-"));
  mkdirSync(join(dir, "recipes"));
});

const run = (answers) => spawnSync(process.execPath, [script], { cwd: dir, encoding: "utf8", input: answers.join("\n") + "\n" });

test("asks for each section and writes the recipe file", () => {
  const result = run([
    "Leek Soup", "", "Soup, weeknight", "4", "20 min", "40 min", "Grandma",
    "Base",
    "2", "", "leeks", "sliced",
    "1/2", "cup", "cream", "",
    "", "", "salt", "to taste",
    "", "", "", "",
    "",
    "Cook the leeks in butter for 10 minutes.", "Add the stock.", "",
    "This soup freezes well.", "",
  ]);
  assert.equal(result.status, 0, result.stderr);
  const expected = readFileSync(new URL("../recipes/leek-soup.md", import.meta.url), "utf8");
  assert.equal(readFileSync(join(dir, "recipes/leek-soup.md"), "utf8"), expected);
});

test("writes a flat list, asks again for a missing item, and skips empty steps and notes", () => {
  const result = run([
    "Toast", "",  "", "", "", "", "",
    "",
    "", "", "", "",
    "2", "slices", "", "toasted", "bread",
    "", "", "", "",
    "", "",
  ]);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Add at least one ingredient/);
  assert.equal(readFileSync(join(dir, "recipes/toast.md"), "utf8"),
    '---\ntitle: Toast\ningredients:\n  - { qty: "2", unit: slices, item: bread, note: toasted }\n---\n');
});

test("asks for another slug if the file exists, and does not write over it", () => {
  writeFileSync(join(dir, "recipes/toast.md"), "my recipe");
  const result = run(["Toast", "", "Bad Slug", "toast-2", "", "", "", "", "", "", "", "", "bread", "", "", "", "", "", "", ""]);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /recipes\/toast\.md exists/);
  assert.match(result.stdout, /lowercase letters/);
  assert.equal(readFileSync(join(dir, "recipes/toast.md"), "utf8"), "my recipe");
  assert.ok(existsSync(join(dir, "recipes/toast-2.md")));
});

test("writes no file if the input stops early", () => {
  const result = run(["Toast", ""]);
  assert.equal(result.status, 1);
  assert.ok(!existsSync(join(dir, "recipes/toast.md")));
});
