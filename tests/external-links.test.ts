import assert from 'node:assert/strict';
import { test } from 'node:test';
import { footerOf, linksOf, mainOf, page, routes } from './helpers/html.ts';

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

test('on the Contact page, the profiles open in a new tab and the email link does not', () => {
  ['/fr/contact', '/en/contact'].forEach((route) => {
    const found = linksOf(mainOf(page(route))).map(({ attributes }) => ({
      href: attributes.href,
      target: attributes.target,
      rel: attributes.rel,
    }));
    const newTab = { target: '_blank', rel: 'noopener noreferrer' };
    assert.deepEqual(
      found,
      [
        {
          href: 'mailto:pierre.payet@outlook.com',
          target: undefined,
          rel: undefined,
        },
        { href: 'https://www.malt.fr/profile/pierrepayet', ...newTab },
        { href: 'https://github.com/p-payet', ...newTab },
        {
          href: 'https://www.linkedin.com/in/pierre-payet-457476136',
          ...newTab,
        },
      ],
      route
    );
  });
});

test('on every page, the links of the footer open in a new tab and say so', () => {
  const examples: Record<string, string[]> = {
    fr: [
      'Voir le code source↗ (nouvel onglet)',
      'S/O Alex Pate↗ (nouvel onglet)',
    ],
    en: ['View source code↗ (new tab)', 'S/O Alex Pate↗ (new tab)'],
  };
  const all = routes();
  assert.ok(all.includes('/fr/blog'), 'the build output has no /fr/blog page');
  assert.ok(all.includes('/en/blog'), 'the build output has no /en/blog page');

  all.forEach((route) => {
    const found = linksOf(footerOf(page(route))).map(
      ({ text, attributes: { href, target, rel } }) => ({
        text,
        href,
        target,
        rel,
      })
    );
    const [viewSource, shoutout] = examples[route.split('/')[1]];
    const newTab = { target: '_blank', rel: 'noopener noreferrer' };
    assert.deepEqual(
      found,
      [
        {
          text: viewSource,
          href: 'https://github.com/p-payet/pierrepayet.dev',
          ...newTab,
        },
        {
          text: shoutout,
          href: 'https://github.com/alexpate/www',
          ...newTab,
        },
      ],
      route
    );
  });
});
