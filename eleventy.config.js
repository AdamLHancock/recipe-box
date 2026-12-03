import { groupIngredients } from "./lib/ingredient-groups.js";

export default function (eleventyConfig) {
  eleventyConfig.addFilter("groupIngredients", groupIngredients);
}

export const config = {
  // The site is served at <username>.github.io/recipe-box, not at the domain root.
  pathPrefix: "/recipe-box/",
  dir: {
    includes: "src/_includes",
  },
};
