import assert from 'node:assert/strict';
import { test } from 'node:test';
import { linksOf, mainOf, page } from './helpers/html.ts';

const external = [
  'https://ecotrace.app',
  'https://www.malt.fr/profile/pierrepayet',
];

test('the links of Home that leave the site are the expected ones, and open in a new tab', () => {
  ['/fr', '/en'].forEach((route) => {
    const found = linksOf(mainOf(page(route)))
      .map(({ attributes }) => attributes)
      .filter(({ href }) => href.startsWith('http'))
      .map(({ href, target, rel }) => ({ href, target, rel }));
    assert.deepEqual(
      found,
      external.map((href) => ({
        href,
        target: '_blank',
        rel: 'noopener noreferrer',
      })),
      route
    );
  });
});
