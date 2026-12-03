// The single source of truth for the group line rule: a line with only the "group" key starts a group.
export function groupIngredients(list) {
  const groups = [];
  for (const line of list) {
    if ("group" in line) {
      groups.push({ name: line.group, items: [] });
      continue;
    }
    if (groups.length === 0) groups.push({ name: null, items: [] });
    groups.at(-1).items.push(line);
  }
  return groups;
}
