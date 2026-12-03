# Recipe Box v1 — Design Document

Dec 3, 2026 · @Adam H

## 1. Purpose and scope

Recipe Box is a public website that shows personal recipes. The recipes are in a paper notebook now. The website makes it easy to find and read a recipe.

This document uses ASD-STE100 Simplified Technical English.

### 1.1 Users

- The owner writes all recipes.
- Visitors read the recipes. Visitors do not sign in.
- Most visitors use a phone in the kitchen.

### 1.2 In scope (v1)

- One page for each recipe.
- A search box. It finds recipes by title and by ingredient.
- Tag pages. Each tag page shows the recipes that have that tag.
- A layout for small screens first.

### 1.3 Not in scope (v1)

- User accounts and sign-in.
- Photos.
- A special layout for printing.
- A custom domain name.
- Servings scaler and shopping lists. See section 8.

## 2. System overview

The site is static. Eleventy makes the HTML pages from Markdown files. GitHub Actions builds the site and puts it on GitHub Pages.

| Part | Selection |
| --- | --- |
| Site generator | Eleventy 3 |
| Runtime | Node.js, current LTS version |
| Hosting | GitHub Pages |
| Address | `<username>.github.io/recipe-box` |
| Build and deploy | GitHub official Pages workflow |
| Style | Pico.css and a small custom CSS file |
| Search | Plain JavaScript, no library |

The repository is public. All recipes, notes and history are public.

The diagram below shows the flow from the recipe file to the live site.

```mermaid
flowchart TD
    A["Recipe file<br/>recipes/leek-soup.md"] --> B[Commit and push to main]
    B --> C["Eleventy build and recipe check<br/>GitHub Actions"]
    C --> D{Build passes?}
    D -- yes --> E["Deploy to GitHub Pages<br/>Recipe pages and tag pages<br/>search.json index"]
    D -- no --> F["Build stops<br/>Error message names the file<br/>Live site does not change"]
```

A push to `main` starts the build. If the check fails, the live site does not change.

## 3. Recipe file format

Each recipe is one Markdown file in the `recipes/` folder. The file name sets the page address. For example, `leek-soup.md` gives `/recipes/leek-soup/`.

### 3.1 Front matter fields

| Field | Type | Required | Example |
| --- | --- | --- | --- |
| `title` | Text | Yes | `Leek Soup` |
| `tags` | List of text | No | `[soup, weeknight]` |
| `servings` | Number | No | `4` |
| `prep` | Text | No | `20 min` |
| `cook` | Text | No | `1 hr 15 min` |
| `source` | Text | No | `Grandma` |
| `ingredients` | List | Yes | See 3.2 |

Use lowercase for tags. Tags are free text. The README gives a list of recommended tags.

### 3.2 Ingredients

Write each ingredient on one line. Use the YAML flow format.

| Key | Required | Meaning | Example |
| --- | --- | --- | --- |
| `qty` | No | Quantity, as text | `"1/2"`, `"2-3"` |
| `unit` | No | Unit, free text | `cup`, `g` |
| `item` | Yes | The ingredient | `leeks` |
| `note` | No | Extra data | `sliced`, `to taste` |

Put quotes around `qty`. This keeps `1/2` as text. The build does not calculate with quantities in v1.

To start a group, write a line with the `group` key only. All ingredients after that line are in the group. A recipe without groups is one flat list.

### 3.3 Body

Write the steps as a numbered Markdown list. Put notes under a `## Notes` heading after the steps.

### 3.4 Example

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

## 4. Site pages

The site has four page templates. There are no other pages in v1.

| Page | Address | Contents |
| --- | --- | --- |
| Home | `/` | A search box. Below it, a list of all recipes, A to Z. |
| Recipe | `/recipes/<slug>/` | Title, details, ingredients, steps and notes. Each tag is a link to its tag page. |
| Tag list | `/tags/` | A list of all tags. |
| Tag | `/tags/<tag>/` | A list of the recipes with that tag, A to Z. |

The recipe page shows ingredient groups as subheadings. It shows each ingredient as one line: quantity, unit, item, note.

The layout is for small screens first. Use large text for the ingredients.

## 5. Search

Search runs in the browser. It does not use a server or a library.

1. At build time, Eleventy writes `search.json`. This file has one entry for each recipe: title, address and ingredient items.
2. The home page loads `search.json`.
3. When the visitor types, the script compares the text with titles and ingredients. The comparison ignores letter case.
4. The script shows only the recipes that match. It hides the other recipes in the list.

This method is fast for some hundred recipes. If spelling errors become a problem, replace the filter with Fuse.js. See section 8.

## 6. Procedures

### 6.1 Add a recipe on a computer

1. Open a terminal in the repository folder.
2. Type `npm run new -- <slug>`. For example, `npm run new -- leek-soup`.
3. Open the new file `recipes/<slug>.md`.
4. Fill in the fields. Delete the fields that you do not use.
5. Write the steps and the notes below the front matter.
6. Type `npm start` to see the site on your computer.
7. Make sure that the recipe page is correct.
8. Commit the file and push it to `main`.

As an alternative to steps 2 to 5, type `npm run add`. The script asks for each part of the recipe and writes the file.

### 6.2 Add a recipe in the GitHub web editor

1. Open the repository on GitHub.
2. Open the `recipes/` folder.
3. Select **Add file**, then **Create new file**.
4. Type the file name, for example `leek-soup.md`.
5. Copy the template from the README into the file.
6. Fill in the fields, the steps and the notes.
7. Select **Commit changes**.

### 6.3 Make sure that the site is updated

1. Open the **Actions** tab on GitHub.
2. Make sure that the last run has a green check mark.
3. If the run failed, read the error message. The message gives the name of the incorrect file.
4. Correct the file and commit it again.

NOTE: If the build fails, the live site does not change. It continues to show the last good version.

## 7. Validation and tests

The build stops if a recipe file has an error. This prevents a bad page on the live site.

| Check | Result if it fails |
| --- | --- |
| The YAML front matter is not correct. | Eleventy stops the build. |
| The `title` field is missing. | The build stops. The message gives the file name. |
| The `ingredients` list is missing or empty. | The build stops. The message gives the file name. |

Tests:

- One test for the search filter. It makes sure that a title match and an ingredient match both show the recipe.
- One test for the recipe check. It makes sure that a file without a title stops the build.

## 8. Decision log and future work

### 8.1 Decisions

| # | Decision | Reason |
| --- | --- | --- |
| 1 | Static site on GitHub Pages | No server. No cost. |
| 2 | No accounts in v1 | One author. Visitors only read. |
| 3 | The owner types all recipes | The source is a paper notebook. |
| 4 | One Markdown file for each recipe | Easy to edit on a computer and on the web. |
| 5 | Eleventy, built by GitHub Actions | Selected by the owner. |
| 6 | Ingredients have separate fields | Keeps scaling and shopping lists possible later. |
| 7 | YAML flow format, one ingredient on each line | Standard YAML. Easy to type on a phone. |
| 8 | Quantity is text | Keeps `1/2` and `2-3` as written. |
| 9 | Group lines in a flat list | One shape for all recipes. No nested indents. |
| 10 | Units and tags are free text | No list to maintain. The README recommends values. |
| 11 | Steps are Markdown | Nothing needs step data. |
| 12 | Times are text | Nothing sorts by time in v1. |
| 13 | Plain JavaScript search | Fast for some hundred recipes. No dependency. |
| 14 | Pico.css | Good layout on phones with little custom CSS. |
| 15 | No photos | Not necessary for v1. |
| 16 | Default GitHub Pages address | No cost. Add a domain later if necessary. |
| 17 | The build stops on a missing title or missing ingredients | Shows errors quickly. |

### 8.2 Future work (not in v1)

- Servings scaler. It uses the ingredient fields.
- Shopping list.
- Search that accepts spelling errors (Fuse.js).
- Photos.

### 8.3 Open question

- How many recipes are in the notebook? This does not change the v1 design.
