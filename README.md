# Recipe Box

Recipe Box is a public website that shows personal recipes. Eleventy builds the site from Markdown files. GitHub Pages serves it at `<username>.github.io/recipe-box`.

See [docs/design.md](docs/design.md) for the full design.

## Requirements

- Node.js 26 (LTS). The `.nvmrc` file gives the version.
- npm.
- [nvm](https://github.com/nvm-sh/nvm), to install and select the Node.js version. Type `nvm install` one time to install the version in `.nvmrc`.

## Commands

| Command | Result |
| --- | --- |
| `nvm use` | Selects the Node.js version in `.nvmrc`. |
| `npm install` | Installs the dependencies. |
| `npm start` | Builds the site and serves it on your computer. The site updates when you save a file. |
| `npm run build` | Builds the site into the `_site/` folder. |
| `npm test` | Runs the tests. |
| `npm run new -- <slug>` | Makes the file `recipes/<slug>.md` from the recipe template. |
| `npm run add` | Asks for each part of a recipe and writes the file `recipes/<slug>.md`. |

## Run the site on your computer

1. Open a terminal in the repository folder.
2. Type `nvm use`.
3. Type `npm install`.
4. Type `npm start`.
5. Open `http://localhost:8080/recipe-box/` in a browser.
6. Type `Ctrl+C` in the terminal to stop the server.

## Run the tests

1. Type `npm test`.
2. Make sure that the output shows `# fail 0`.

The GitHub Actions build also runs the tests. If a test fails, the site does not deploy.

## Add a recipe on a computer

1. Open a terminal in the repository folder.
2. Type `npm run new -- <slug>`. For example, `npm run new -- leek-soup`.
3. Open the new file `recipes/<slug>.md`.
4. Replace the example values with your recipe. Delete the fields that you do not use.
5. Replace the example steps and notes below the front matter.
6. Type `npm start` to see the site on your computer.
7. Make sure that the recipe page is correct.
8. Commit the file and push it to `main`.

CAUTION: `npm run new` does not write over a file that exists. Use a new slug for each recipe.

## Add a recipe with questions

1. Open a terminal in the repository folder.
2. Type `npm run add`.
3. Type the title. Press Enter to accept the suggested slug, or type a different slug.
4. Type the tags, servings, prep time, cook time and source. Press Enter to skip a field.
5. Type a group name, or press Enter for a recipe without groups.
6. Type the qty, unit, item and note for each ingredient. Press Enter to skip a field. The item is required.
7. Press Enter on all four ingredient questions to end the group.
8. If you use groups, type the next group name. Press Enter to go to the steps.
9. Type each step. Press Enter on an empty step to go to the notes.
10. Type each note line. Press Enter on an empty line to write the file.
11. Type `npm start` and make sure that the recipe page is correct.
12. Commit the file and push it to `main`.

NOTE: If you stop the script before the last step, it does not write a file.

## Add a recipe in the GitHub web editor

1. Open the repository on GitHub.
2. Open the `recipes/` folder.
3. Select **Add file**, then **Create new file**.
4. Type the file name, for example `leek-soup.md`.
5. Copy the recipe template below into the file.
6. Replace the example values, steps and notes with your recipe.
7. Select **Commit changes**.

## Set up GitHub Pages (one time)

Do this procedure before the first push to `main`.

1. Open the repository on GitHub.
2. Select **Settings**, then **Pages**.
3. Set **Source** to **GitHub Actions**.

NOTE: The workflow `.github/workflows/pages.yml` builds and deploys the site on each push to `main`. Without this setting, the deploy fails.

## Make sure that the site is updated

1. Open the **Actions** tab on GitHub.
2. Make sure that the last run has a green check mark.
3. If the run failed, read the error message. The message gives the name of the incorrect file.
4. Correct the file and commit it again.

NOTE: If the build fails, the live site does not change. It continues to show the last good version.

## Recipe template

The file name sets the page address. For example, `leek-soup.md` gives `/recipes/leek-soup/`. Use only lowercase letters, numbers and hyphens in the file name.

```markdown
---
title: Leek Soup
tags: [soup, weeknight]
servings: 4
prep: 20 min
cook: 40 min
source: Grandma
ingredients:
  - { group: Base }
  - { qty: "2", item: leeks, note: sliced }
  - { qty: "1/2", unit: cup, item: cream }
  - { item: salt, note: to taste }
---
1. Cook the leeks in butter for 10 minutes.
2. Add the stock.

## Notes
This soup freezes well.
```

Rules:

- `title` and `ingredients` are necessary. The build stops if one is missing.
- Write each ingredient on one line.
- Put quotes around `qty`, for example `"1/2"`.
- Only `item` is necessary in an ingredient line.
- To start a group, write a line with the `group` key only.
- Write the steps as a numbered list. Put notes under a `## Notes` heading.

## Recommended tags

Use lowercase for tags. Tags are free text. Do not use the tag `recipes`, because the site uses this name. Use these tags when they apply:

`breakfast`, `lunch`, `dinner`, `soup`, `salad`, `side`, `dessert`, `baking`, `bread`, `snack`, `drink`, `vegetarian`, `vegan`, `weeknight`, `freezer`, `holiday`

## Recommended units

Units are free text. Use these units when they apply:

`tsp`, `tbsp`, `cup`, `ml`, `l`, `g`, `kg`, `oz`, `lb`, `pinch`, `clove`, `can`

## Project files

| Path | Job |
| --- | --- |
| `recipes/*.md` | One file for each recipe. The only data source. |
| `lib/recipe-check.js` | Stops the build if a recipe has no title or no ingredients. |
| `lib/ingredient-groups.js` | Converts the flat ingredient list into groups. |
| `lib/search-filter.js` | Selects the recipes that match the search text. |
| `src/` | Page templates, search script and CSS. |
| `templates/recipe.md` | The recipe template. Keep it the same as the template in this README. |
| `scripts/new-recipe.js` | The `npm run new` command. |
| `scripts/add-recipe.js` | The `npm run add` command. |
| `lib/recipe-file.js` | Writes recipe data as the text of a recipe file. |
| `lib/slug.js` | Holds the slug rule: lowercase letters, numbers and hyphens. |
| `test/` | The tests for `npm test`. |
| `eleventy.config.js` | Eleventy settings, with the `/recipe-box/` path prefix. |
| `.github/workflows/pages.yml` | Tests, builds and deploys the site on each push to `main`. |
