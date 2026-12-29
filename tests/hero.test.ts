import assert from 'node:assert/strict';
import { test } from 'node:test';
import { linksOf, mainOf, page } from './helpers/html.ts';

/** The one link of the `<main>` of a page whose text starts with this label. */
const link = (route: string, label: string) => {
  const found = linksOf(mainOf(page(route))).filter(({ text }) =>
    text.startsWith(label)
  );
  assert.equal(found.length, 1, `${route} has ${found.length} links "${label}"`);
  return found[0];
};

test('the CV button of Home opens the CV of the locale in a new tab', () => {
  const examples = [
    ['/fr', 'Voir mon CV', '↗ (nouvel onglet)', 'FR'],
    ['/en', 'View my CV', '↗ (new tab)', 'EN'],
  ];
  examples.forEach(([route, label, newTab, language]) => {
    const { text, attributes } = link(route, label);
    assert.equal(text, `${label}${newTab}`);
    assert.equal(
      attributes.href,
      `/cv/CV-Pierre-Payet-fullstack-software-engineer-${language}.pdf`
    );
    assert.equal(attributes.target, '_blank');
    assert.equal(attributes.rel, 'noopener noreferrer');
  });
});

test('the contact button of Home goes to the Contact page of the locale', () => {
  assert.equal(link('/fr', 'Me contacter').attributes.href, '/fr/contact');
  assert.equal(link('/en', 'Contact me').attributes.href, '/en/contact');
});
