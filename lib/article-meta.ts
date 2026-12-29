// Relative imports only: the tests import this module, and Node does not resolve `@/`.
import { type Locale } from '../i18n/config.ts';

const dateLocales: Record<Locale, string> = { fr: 'fr-FR', en: 'en-US' };

/** A date as the site shows it: `4 mai 2020`, `May 4, 2020`. */
export function formatDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(dateLocales[locale], {
    dateStyle: 'medium',
  }).format(new Date(date));
}

/** The meta line of an article: its date, then the label of its category when it has one. */
export function articleMeta(
  { date, category }: { date: string; category?: string },
  locale: Locale,
  labelOf: (category: string) => string
): string {
  const formattedDate = formatDate(date, locale);
  return category ? `${formattedDate} · ${labelOf(category)}` : formattedDate;
}
