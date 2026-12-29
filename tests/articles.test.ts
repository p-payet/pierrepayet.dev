import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { page, textOf } from './helpers/html.ts';

/** The article links of a page. */
const rowsOf = (route: string): string[] => {
  const main = page(route).match(/<main\b[\s\S]*<\/main>/)?.[0] ?? '';
  return (
    main.match(/<a\b[^>]*href="\/(?:fr|en)\/blog\/[^"]+"[^>]*>[\s\S]*?<\/a>/g) ?? []
  );
};

/** What an article link shows besides its title and its summary. */
const metaLine = (row: string): string =>
  textOf(row.replace(/<(h[1-6]|p)\b[^>]*>[\s\S]*?<\/\1>/g, ''));

const metaLines = (route: string): string[] => rowsOf(route).map(metaLine);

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

/** The date in the file name of a post, `2026-04-23-<slug>.mdx`. */
const fileDate = (locale: string, slug: string): string | undefined =>
  readdirSync(join(import.meta.dirname, '..', 'posts', locale))
    .find((file) => file.slice('2026-04-23-'.length) === `${slug}.mdx`)
    ?.slice(0, '2026-04-23'.length);

test('the date of each article row is machine-readable', () => {
  assert.equal(
    fileDate('fr', 'unique-identity-of-entities-in-ddd'),
    '2026-04-23'
  );

  ['/fr', '/en', '/fr/blog', '/en/blog'].forEach((route) => {
    const rows = rowsOf(route);
    assert.ok(rows.length >= 3, `${route} has ${rows.length} article rows`);

    rows.forEach((row) => {
      const [, locale, slug] = row.match(/href="\/(fr|en)\/blog\/([^"]+)"/) ?? [];
      const times = row.match(/<time\b[^>]*>[\s\S]*?<\/time>/g) ?? [];
      assert.deepEqual(
        times.map((time) => ({
          datetime: time.match(/\bdatetime="([^"]*)"/i)?.[1],
          text: textOf(time),
        })),
        [
          {
            datetime: fileDate(locale, slug),
            // The date alone: neither the words before it nor the category after it.
            text: metaLine(row)
              .replace(/^(Publié le|Published on) /, '')
              .split(' · ')[0],
          },
        ],
        `${route}, ${slug}`
      );
    });
  });
});
