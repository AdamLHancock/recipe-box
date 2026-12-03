import { groupIngredients } from "./lib/ingredient-groups.js";

export default function (eleventyConfig) {
  eleventyConfig.addFilter("groupIngredients", groupIngredients);
  eleventyConfig.addCollection("recipes", (api) => api.getFilteredByGlob("recipes/*.md"));
  eleventyConfig.addPassthroughCopy({
    "src/js": "js",
    "src/css": "css",
    "lib/search-filter.js": "js/search-filter.js",
    "node_modules/@picocss/pico/css/pico.min.css": "css/pico.min.css",
  });
}

export const config = {
  // The site is served at <username>.github.io/recipe-box, not at the domain root.
  pathPrefix: "/recipe-box/",
  dir: {
    includes: "src/_includes",
  },
};
