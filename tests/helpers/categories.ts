import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';

const postsDir = join(import.meta.dirname, '..', '..', 'posts');

/** The categories found in the front matter of the posts of every locale, once each. */
export function postCategories(): string[] {
  const categories = readdirSync(postsDir, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => matter(readFileSync(join(postsDir, file), 'utf8')).data.category)
    .filter((category) => category !== undefined);
  return Array.from(new Set<string>(categories)).sort();
}

/** The categories that have no label in a translation file. */
export function withoutLabel(
  categories: string[],
  messages: { categories?: Record<string, string> }
): string[] {
  return categories.filter((category) => !messages.categories?.[category]);
}
