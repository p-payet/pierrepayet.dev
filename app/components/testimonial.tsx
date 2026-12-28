import { getTranslations } from 'next-intl/server';
import clsx from 'clsx';

interface Props {
  /** A key of `home.testimonials` in the translation files. */
  translationKey: string;
  /** Larger, with its quotation marks in the accent colour. */
  featured?: boolean;
}

export async function Testimonial({ translationKey, featured = false }: Props) {
  const t = await getTranslations(`home.testimonials.${translationKey}`);

  return (
    <figure className={clsx(!featured && 'pt-5 border-t border-slate-300')}>
      <blockquote
        className={
          featured
            ? 'text-2xl leading-[1.4] font-medium tracking-[-0.015em] text-pretty text-slate-950'
            : 'text-base leading-[1.6] text-slate-800'
        }
      >
        {t.rich('quote', {
          // The quotation marks, with the space inside them.
          mark: (chunks) =>
            featured ? <span className="text-accent">{chunks}</span> : chunks,
        })}
      </blockquote>
      <figcaption
        className={clsx(
          'font-mono text-xs leading-[1.6] font-medium text-slate-600',
          featured ? 'mt-3.5' : 'mt-2.5'
        )}
      >
        {t('caption')}
      </figcaption>
    </figure>
  );
}
