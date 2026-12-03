// The single source of truth for the search match rule. The browser and the tests import this file.
export function filterRecipes(entries, text) {
  const query = text.trim().toLowerCase();
  if (!query) return entries;
  return entries.filter(
    (entry) =>
      entry.title.toLowerCase().includes(query) ||
      entry.ingredients.some((item) => item.toLowerCase().includes(query)),
  );
}
