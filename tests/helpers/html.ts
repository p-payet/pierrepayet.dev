// Reads the pages that `pnpm build` prerenders, so that a test asserts on the HTML that is served.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { locales } from '../../i18n/config.ts';

const buildDir = join(import.meta.dirname, '..', '..', '.next', 'server', 'app');

const fileOf = (route: string) => join(buildDir, `${route.slice(1)}.html`);

/** The routes of the prerendered pages of every locale: `/fr`, `/fr/info`, `/en/blog/<slug>`… */
export function routes(): string[] {
  if (!existsSync(buildDir)) {
    throw new Error(
      'No build output in .next/server/app: run "pnpm build" before "pnpm test".'
    );
  }
  return locales.flatMap((locale) => {
    const home = `/${locale}`;
    const inside = join(buildDir, locale);
    const files = existsSync(inside)
      ? readdirSync(inside, { recursive: true, encoding: 'utf8' })
      : [];
    const below = files
      .filter((file) => file.endsWith('.html'))
      .map((file) => `${home}/${file.slice(0, -'.html'.length)}`)
      .sort();
    return existsSync(fileOf(home)) ? [home, ...below] : below;
  });
}

/** The HTML of a page, without the scripts that repeat its content for hydration. */
export function page(route: string): string {
  if (!existsSync(fileOf(route))) {
    throw new Error(
      `No prerendered page for ${route}: run "pnpm build" before "pnpm test".`
    );
  }
  return without(
    without(
      readFileSync(fileOf(route), 'utf8'),
      /<script\b[\s\S]*?<\/script\b[^>]*>/gi
    ),
    /<!--[\s\S]*?--!?>/g
  );
}

/**
 * The text without any match of the pattern. One removal can join its two sides into a new match
 * (`<scr<script></script>ipt>`), so it removes again until nothing is left to remove.
 */
function without(text: string, pattern: RegExp): string {
  let rest = text;
  let before: string;
  do {
    before = rest;
    rest = rest.replace(pattern, '');
  } while (rest !== before);
  return rest;
}

const entities: Record<string, string> = {
  '&#x27;': "'",
  '&quot;': '"',
  '&lt;': '<',
  '&gt;': '>',
  '&nbsp;': '\u00a0',
  '&amp;': '&',
};

/** The visible text: tags removed, ordinary whitespace collapsed, non-breaking spaces kept. */
export function textOf(html: string): string {
  return without(html, /<[^>]+>/g)
    .replace(/&#x27;|&quot;|&lt;|&gt;|&nbsp;|&amp;/g, (entity) => entities[entity])
    .replace(/[ \t\r\n]+/g, ' ')
    .trim();
}

/** The text of each element with this tag name, in the order of the page. */
export function textsOf(html: string, tag: string): string[] {
  const elements = html.match(
    new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?</${tag}>`, 'g')
  );
  return (elements ?? []).map(textOf);
}

/** The `<main>` element of a page: what the page shows besides the header and the footer. */
export function mainOf(html: string): string {
  const main = html.match(/<main\b[\s\S]*<\/main>/);
  if (!main) throw new Error('The page has no <main> element.');
  return main[0];
}

/** The `<footer>` element of a page. */
export function footerOf(html: string): string {
  const footer = html.match(/<footer\b[\s\S]*<\/footer>/);
  if (!footer) throw new Error('The page has no <footer> element.');
  return footer[0];
}

/** The links, in the order of the page, each with its text and its attributes. */
export function linksOf(
  html: string
): { text: string; attributes: Record<string, string> }[] {
  return (html.match(/<a\b[^>]*>[\s\S]*?<\/a>/g) ?? []).map((element) => {
    const attributes: Record<string, string> = {};
    const tag = element.slice(0, element.indexOf('>'));
    (tag.match(/[\w-]+="[^"]*"/g) ?? []).forEach((attribute) => {
      const equals = attribute.indexOf('=');
      attributes[attribute.slice(0, equals)] = attribute.slice(equals + 2, -1);
    });
    return { text: textOf(element), attributes };
  });
}
