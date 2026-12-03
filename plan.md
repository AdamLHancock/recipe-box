# Recipe Box v1 — Build Plan

This plan gives the steps to build Recipe Box v1 to the production-ready stage. It follows [docs/design.md](docs/design.md) and [docs/architecture.md](docs/architecture.md). If this plan and the design are different, the design is correct.

## 1. Scope

The plan builds only the v1 scope in design section 1.2. It does not build these items:

- User accounts and sign-in.
- Photos.
- A special layout for printing.
- A custom domain name.
- Servings scaler, shopping list and Fuse.js search.

## 2. Target file layout

```text
recipe-box/
├── .github/workflows/pages.yml    GitHub official Pages workflow
├── .nvmrc                         Node.js LTS version
├── eleventy.config.js             Eleventy settings
├── package.json                   Scripts and dependencies
├── README.md                      Procedures, template, recommended tags and units
├── recipes/
│   ├── recipes.11tydata.js        Layout, permalink and recipe check call
│   └── leek-soup.md               Sample recipe
├── scripts/new-recipe.js          The `npm run new` command
├── src/
│   ├── _includes/base.njk         Page frame
│   ├── _includes/recipe.njk       Recipe page layout
│   ├── index.njk                  Home page
│   ├── search.json.njk            Search index
│   ├── tags.njk                   Tag list page
│   ├── tag.njk                    Tag page
│   ├── css/site.css               Custom CSS
│   └── js/search.js               Home page search script
├── lib/
│   ├── recipe-check.js            Recipe check
│   ├── ingredient-groups.js       Ingredient groups
│   └── search-filter.js           Search filter
├── templates/recipe.md            Recipe template
└── test/
    ├── recipe-check.test.js
    └── search-filter.test.js
```

The names are a recommendation. Change a name if Eleventy needs a different name.

## 3. Modules

Each module has one responsibility. Other code calls the module and does not copy its logic.

| Module | Responsibility | Exports |
| --- | --- | --- |
| `lib/recipe-check.js` | Rejects a recipe that has no title or no ingredients. | `checkRecipe(data, filePath)` |
| `lib/ingredient-groups.js` | Converts the flat ingredient list into groups. | `groupIngredients(list)` |
| `lib/search-filter.js` | Selects the search entries that match the search text. | `filterRecipes(entries, text)` |
| `src/js/search.js` | Connects the search box to the search filter. | None |
| `scripts/new-recipe.js` | Makes a new recipe file from the recipe template. | None |
| `templates/recipe.md` | Holds the recipe template. | None |

## 4. Steps

Do the steps in sequence. Each step has a check. Do not start the next step until the check passes.

After the check passes, commit the step. Use the message `Step <n>: <step title>`, for example `Step 1: Set up the project`.

### Step 1. Set up the project

1. Run `git init` if necessary. Add a `.gitignore` for `node_modules/` and `_site/`.
2. Add `package.json` with Eleventy 3 as a dev dependency.
3. Add `.nvmrc` with the current Node.js LTS version. Add the same version to `engines`.
4. Add the scripts `start`, `build`, `test` and `new`.
5. Use the built-in `node --test` runner for `test`. Do not add a test library.

→ verify: `npm install` and `npm run build` complete without errors.

### Step 2. Set the path prefix

The site is at `<username>.github.io/recipe-box`, not at the domain root.

1. Set `pathPrefix: "/recipe-box/"` in `eleventy.config.js`.
2. Send each internal link through the `url` filter. This includes CSS links, page links and the `search.json` fetch.

→ verify: In `_site/`, all internal links start with `/recipe-box/`.

### Step 3. Write the recipe check

Write the test first.

1. Write `test/recipe-check.test.js`. Test that a file without a title throws an error.
2. Add tests for a missing `ingredients` list and an empty `ingredients` list.
3. Make sure that each error message contains the file name.
4. Write `lib/recipe-check.js` until the tests pass.
5. Call `checkRecipe` from `recipes/recipes.11tydata.js`, so that each recipe is checked at build time.

→ verify: `npm test` passes. A recipe without a title stops `npm run build`. The message gives the file name.

### Step 4. Make the recipe page

1. In `recipes/recipes.11tydata.js`, set the layout to `recipe.njk`.
2. Set the permalink to `/recipes/<slug>/`.
3. Write `lib/ingredient-groups.js`. A line with the `group` key only starts a new group.
4. Add a test for `groupIngredients`: one test with groups, one test without groups.
5. Write `recipe.njk`. Show the title, the details, the ingredients, the steps and the notes.
6. Show each group as a subheading. Show each ingredient as one line: quantity, unit, item, note.
7. Make each tag a link to its tag page.

→ verify: `npm start` shows `/recipe-box/recipes/leek-soup/` with all fields of the sample recipe.

### Step 5. Make the tag pages

Eleventy makes a collection for each tag from the `tags` field.

1. Write `tags.njk`. It shows a list of all tags, A to Z.
2. Write `tag.njk`. Use pagination over the tag collections to make one page for each tag.
3. Sort the recipes on each tag page A to Z by title.
4. Remove the internal collection `all` from both pages.

→ verify: `/tags/` shows `soup` and `weeknight`. `/tags/soup/` shows Leek Soup.

### Step 6. Make the home page and search

Write the search filter test first.

1. Write `test/search-filter.test.js`. Test that a title match and an ingredient match both return the recipe.
2. Add a test that the match ignores letter case.
3. Write `lib/search-filter.js` as an ES module until the tests pass.
4. Write `search.json.njk`. Give each recipe one entry: title, address and ingredient items.
5. Write `index.njk`. Show a search box with a label, then all recipes A to Z.
6. Write `src/js/search.js`. Load `search.json` and call `filterRecipes`. Hide the recipes that do not match.
7. Copy `lib/search-filter.js` to the site output, so that the browser imports the same file as the test.

→ verify: `npm test` passes. On the home page, type "leek" and then "cream". Each search shows Leek Soup.

NOTE: If JavaScript does not run, the home page shows the full list. The search box does nothing.

### Step 7. Add the style

1. Add Pico.css from npm as a dependency. Copy it to the site output with passthrough copy. Do not use a CDN.
2. Write `src/css/site.css`. Use large text for the ingredients.
3. Keep the custom CSS small.

→ verify: On a phone-width screen (360 px), all pages are easy to read and there is no side scroll.

### Step 8. Write the new recipe command

1. Write `templates/recipe.md` with all fields from design section 3.1.
2. Write `scripts/new-recipe.js`. It copies the template to `recipes/<slug>.md`.
3. Make sure that the command stops with an error if the file exists.
4. Make sure that the command stops with an error if the slug is missing.

CAUTION: The command must not write over a recipe file that exists. This prevents the loss of a recipe.

→ verify: `npm run new -- test-dish` makes the file. A second run with the same slug stops and does not change the file.

### Step 9. Write the README

1. Give the purpose of the site in one paragraph.
2. Copy the procedures from design sections 6.1, 6.2 and 6.3.
3. Include the recipe template. Read it from `templates/recipe.md` and copy it exactly.
4. Give a list of recommended tags and units.
5. Write the README in ASD-STE100.

→ verify: An owner can add a recipe with the GitHub web editor and only the README.

### Step 10. Add the sample recipe

1. Add `recipes/leek-soup.md`. Use the example in design section 3.4.

→ verify: `npm run build` makes the recipe page, two tag pages and a `search.json` entry for Leek Soup.

### Step 11. Set up the deploy

1. Write `.github/workflows/pages.yml`. Start it on each push to `main`.
2. Use `actions/setup-node` with the version from `.nvmrc`.
3. Run `npm ci`, then `npm test`, then `npm run build`.
4. Use `actions/configure-pages`, `actions/upload-pages-artifact` and `actions/deploy-pages`.
5. Deploy only if all earlier steps pass.

The owner must do this step on GitHub one time:

1. Open **Settings**, then **Pages**.
2. Set **Source** to **GitHub Actions**.

→ verify: A push to `main` gives a green run. The site is live at `<username>.github.io/recipe-box`.

### Step 12. Do the release test

1. Push a recipe without a title to `main`.
2. Make sure that the run fails and the error message gives the file name.
3. Make sure that the live site does not change.
4. Revert the bad recipe and push again.
5. Open the live site on a phone. Do a search by title and by ingredient.
6. Open a recipe page, the tag list and a tag page from the phone.

→ verify: All items in section 5 are true.

## 5. Definition of done

Recipe Box v1 is production ready when all these items are true:

- `npm test` passes. It tests the recipe check, the search filter and the ingredient groups.
- A recipe without a title or without ingredients stops the build. The message gives the file name.
- When the build fails, the live site does not change.
- The live site shows the home page, the recipe pages, the tag list and the tag pages.
- All links work under the `/recipe-box/` path.
- Search finds a recipe by title and by ingredient. It ignores letter case.
- The pages are easy to read on a phone.
- The README lets the owner add a recipe on a computer and in the GitHub web editor.
- `npm run new` does not write over a recipe file that exists.
