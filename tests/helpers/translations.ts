import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/** The content of a translation file. */
export const messages = (locale: string) =>
  JSON.parse(
    readFileSync(
      join(import.meta.dirname, '..', '..', 'translations', `${locale}.json`),
      'utf8'
    )
  );
