import { checkRecipe } from "../lib/recipe-check.js";

export default {
  layout: "recipe.njk",
  eleventyComputed: {
    // Runs the recipe check on each recipe file. An error stops the build.
    recipeCheck: (data) => checkRecipe(data, data.page.inputPath),
  },
};
