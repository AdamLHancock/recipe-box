import { groupIngredients } from "../lib/ingredient-groups.js";

export const data = {
  permalink: "/search.json",
  eleventyExcludeFromCollections: true,
};

// One entry for each recipe: title, address and ingredient items.
export function render({ collections }) {
  const entries = collections.recipes.map((recipe) => ({
    title: recipe.data.title,
    url: recipe.url,
    ingredients: groupIngredients(recipe.data.ingredients).flatMap((group) => group.items.map((i) => i.item)),
  }));
  return JSON.stringify(entries);
}
