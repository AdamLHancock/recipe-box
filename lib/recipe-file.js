// Writes recipe data as the text of a recipe file, in the format of docs/design.md section 3.
// Plain text starts with a letter, or has a space, so YAML never reads it as a number or a date.
const PLAIN = /^(?=[a-z]|.* )[a-z0-9][a-z0-9 ./()-]*$/i;
const YAML_WORDS = /^(true|false|null|yes|no|on|off|y|n)$/i;

// A JSON string is also a valid YAML double-quoted string.
const text = (value) => (PLAIN.test(value) && !YAML_WORDS.test(value) && !value.endsWith(" ") ? value : JSON.stringify(value));

const ingredientLine = (ingredient) => {
  const keys = Object.entries(ingredient).map(([key, value]) => `${key}: ${key === "qty" ? JSON.stringify(value) : text(value)}`);
  return `  - { ${keys.join(", ")} }`;
};

export function formatRecipe({ title, tags = [], servings, prep, cook, source, ingredients, steps = [], notes = [] }) {
  const lines = ["---", `title: ${text(title)}`];
  if (tags.length) lines.push(`tags: [${tags.map(text).join(", ")}]`);
  if (servings) lines.push(`servings: ${servings}`);
  if (prep) lines.push(`prep: ${text(prep)}`);
  if (cook) lines.push(`cook: ${text(cook)}`);
  if (source) lines.push(`source: ${text(source)}`);
  lines.push("ingredients:", ...ingredients.map(ingredientLine), "---");
  lines.push(...steps.map((step, index) => `${index + 1}. ${step}`));
  if (notes.length) lines.push("", "## Notes", notes.join("\n\n"));
  return lines.join("\n") + "\n";
}
