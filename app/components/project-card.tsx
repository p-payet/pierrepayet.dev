import { getTranslations } from 'next-intl/server';
import clsx from 'clsx';
import { NewTabLabel } from '@/app/components/new-tab-label';

interface Props {
  /** A key of `home.projects` in the translation files. */
  translationKey: string;
  /** Where the whole card leads, outside the site. Without it, the card is not a link. */
  href?: string;
  /** The visual at the top of the card. */
  children: React.ReactNode;
}

const card = 'block rounded-2xl bg-slate-100 px-3 pt-3 pb-5';

export async function ProjectCard({ translationKey, href, children }: Props) {
  const t = await getTranslations(`home.projects.${translationKey}`);

  const content = (
    <>
      {children}
      <h3 className="mx-1 mt-4 font-semibold text-xl leading-[1.3] tracking-[-0.02em] text-slate-950">
        {href ? <NewTabLabel accent>{t('name')}</NewTabLabel> : t('name')}
      </h3>
      <p className="mx-1 mt-1.5 text-[15px] leading-[1.6] text-slate-700">
        {t.rich('description', {
          // The same look as an `em` of an article (tailwind.config.js).
          em: (chunks) => (
            <em className="not-italic [font-variation-settings:'ital'_10]">
              {chunks}
            </em>
          ),
        })}
      </p>
      <p className="mx-1 mt-2.5 font-mono text-xs leading-[1.6] font-medium text-slate-600">
        {t('stack')}
        <br />
        {t('status')}
      </p>
    </>
  );

  if (!href) {
    return <div className={clsx(card, 'cursor-default')}>{content}</div>;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(card, 'group hover:bg-slate-200 transition-colors')}
    >
      {content}
    </a>
  );
}
