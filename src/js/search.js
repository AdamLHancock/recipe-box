// Connects the search box to the search filter. Without JavaScript, the full list stays visible.
import { filterRecipes } from "./search-filter.js";

const input = document.getElementById("search");
const items = [...document.querySelectorAll("#recipe-list li")];
const noResults = document.getElementById("no-results");
const entries = await (await fetch(input.dataset.index)).json();

function update() {
  const shown = new Set(filterRecipes(entries, input.value).map((entry) => entry.url));
  for (const item of items) item.hidden = !shown.has(item.dataset.url);
  noResults.hidden = shown.size > 0;
}

input.addEventListener("input", update);
update(); // The browser can keep the search text after a back navigation.
