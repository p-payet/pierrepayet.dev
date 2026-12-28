import { getTranslations } from 'next-intl/server';

interface Props {
  /** A key of `home.method` in the translation files. */
  translationKey: string;
}

/** A row of "Ma façon de travailler": a principle, what it means, and a proof of it. */
export async function MethodRow({ translationKey }: Props) {
  const t = await getTranslations(`home.method.${translationKey}`);

  return (
    <div className="flex flex-wrap gap-x-8 gap-y-2 py-6 border-t border-slate-200 last:border-b">
      {/* The two bases are what sends the text below the title on a phone. */}
      <h3 className="flex-[1_1_170px] font-semibold text-xl leading-[1.3] tracking-[-0.02em] text-slate-950">
        {t('title')}
      </h3>
      <div className="flex-[999_1_340px] min-w-0">
        <p className="text-base leading-[1.6] text-slate-700">{t('text')}</p>
        <p className="mt-3 text-xs leading-[1.6] font-medium text-slate-800">
          {/* Outside the monospace text: the arrow is drawn in Saans. */}
          <span
            aria-hidden="true"
            className="mr-1 text-[15px] leading-none text-accent"
          >
            →
          </span>{' '}
          <span className="font-mono">
            {t.rich('proof', {
              strong: (chunks) => (
                <strong className="font-semibold text-slate-950">
                  {chunks}
                </strong>
              ),
            })}
          </span>
        </p>
      </div>
    </div>
  );
}
