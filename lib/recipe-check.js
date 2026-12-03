// The single source of truth for the required recipe fields.
export function checkRecipe(data, filePath) {
  if (!data.title) {
    throw new Error(`${filePath}: the "title" field is missing.`);
  }
  if (!Array.isArray(data.ingredients) || data.ingredients.length === 0) {
    throw new Error(`${filePath}: the "ingredients" list is missing or empty.`);
  }
}
