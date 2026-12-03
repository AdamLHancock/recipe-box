// The single source of truth for the recipe slug rule: lowercase letters, numbers and hyphens.
export const isSlug = (slug) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug);

export const toSlug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
