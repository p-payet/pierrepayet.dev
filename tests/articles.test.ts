import assert from 'node:assert/strict';
import { test } from 'node:test';
import { page, textOf } from './helpers/html.ts';

/** What each article link of a page shows besides its title and its summary. */
const metaLines = (route: string): string[] => {
  const main = page(route).match(/<main\b[\s\S]*<\/main>/)?.[0] ?? '';
  const rows =
    main.match(/<a\b[^>]*href="\/(?:fr|en)\/blog\/[^"]+"[^>]*>[\s\S]*?<\/a>/g) ?? [];
  return rows.map((row) =>
    textOf(row.replace(/<(h[1-6]|p)\b[^>]*>[\s\S]*?<\/\1>/g, ''))
  );
};

// These are the latest posts: publishing one shifts the rows, and the expected lines with them.
test('the three article rows of Home show the date and the category', () => {
  assert.deepEqual(metaLines('/fr'), [
    '23 avr. 2026 · Craft',
    '22 déc. 2024 · Craft',
    '4 mai 2020 · Sécurité',
  ]);
  assert.deepEqual(metaLines('/en'), [
    'Apr 23, 2026 · Craft',
    'Dec 22, 2024 · Craft',
    'May 4, 2020 · Security',
  ]);
});

test('the Blog page shows "Publié le" and the date, without the category', () => {
  assert.equal(metaLines('/fr/blog')[0], 'Publié le 23 avr. 2026');
  assert.equal(metaLines('/en/blog')[0], 'Published on Apr 23, 2026');
});
