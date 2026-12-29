import { useTranslations } from 'next-intl';
import clsx from 'clsx';

interface Props {
  children: string;
  /** The arrow in the accent colour, for a plain link or a card title. Without it, the arrow has the colour of the text. */
  accent?: boolean;
}

/**
 * The label of a link that opens a new tab: it ends with a `↗`, and with a text that says so to a
 * screen reader. The arrow moves when the pointer is on the link, if the link has the class `group`.
 */
export function NewTabLabel({ children, accent = false }: Props) {
  const t = useTranslations('links');
  const lastWord = children.lastIndexOf(' ') + 1;

  return (
    <>
      {children.slice(0, lastWord)}
      {/* The browser can break a line before an inline block: this keeps the arrow with the last word. */}
      <span className="whitespace-nowrap">
        {children.slice(lastWord)}
        <span
          aria-hidden="true"
          className={clsx(
            'inline-block ml-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform',
            accent && 'text-[0.8em] leading-none text-accent duration-200'
          )}
        >
          ↗
        </span>
      </span>{' '}
      <span className="sr-only">{t('newTab')}</span>
    </>
  );
}
