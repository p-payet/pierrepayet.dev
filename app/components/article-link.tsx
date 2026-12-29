import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Title } from '@/app/components/title';
import { type Locale } from '@/i18n/config';
import { articleMeta, formatDate } from '@/lib/article-meta';

interface Props {
  title: string;
  date: string;
  /** Shown by the `home` variant only. */
  category?: string;
  summary: string;
  href: string;
  locale: Locale;
  variant?: 'blog' | 'home';
}

export async function ArticleLink({
  title,
  date,
  category,
  summary,
  href,
  locale,
  variant = 'blog',
}: Props) {
  if (variant === 'home') {
    const t = await getTranslations('categories');
    const day = formatDate(date, locale);
    // The meta line starts with the date.
    const afterDay = articleMeta({ date, category }, locale, t).slice(day.length);

    return (
      <Link
        href={href}
        className="block py-6 border-t border-slate-200 last:border-b"
      >
        <h3 className="font-semibold text-xl leading-[1.3] tracking-[-0.02em] text-slate-950">
          {title}
        </h3>
        <span className="block mt-1.5 font-mono text-xs font-medium text-slate-600">
          <time dateTime={date}>{day}</time>
          {afterDay}
        </span>
        <p className="mt-2 text-base leading-[1.6] text-slate-700">{summary}</p>
      </Link>
    );
  }

  const t = await getTranslations('dates');

  return (
    <Link href={href} className="flex flex-col gap-4 py-8 first:pt-0">
      <div className="flex flex-col">
        <Title as="h2" variant="secondary">
          {title}
        </Title>
        <span className="text-slate-500 text-sm tracking-tight font-mono block mt-2">
          {t('publishedOn')}{' '}
          <time dateTime={date}>{formatDate(date, locale)}</time>
        </span>

        <p className="mt-2 text-slate-700 text-base">{summary}</p>
      </div>
    </Link>
  );
}
