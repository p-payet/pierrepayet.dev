import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getAllPosts } from '@/lib/articles';
import { ArticleLink } from '@/app/components/article-link';
import { SectionTitle } from '@/app/components/section-title';
import { Avatar } from '@/app/components/avatar';
import { type Locale } from '@/i18n/config';
import { ButtonLink } from '@/app/components/button-link';
import { CVButton } from '@/app/components/cv-button';

type Props = {
  params: Promise<{ locale: Locale }>;
};

const tags = ['stack', 'craft', 'agents'] as const;

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('home');
  const posts = await getAllPosts({
    includeDrafts: process.env.NODE_ENV === 'development',
    locale,
  });

  return (
    <main className="grid gap-14 pb-14 px-4 md:px-0">
      <section>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <Avatar />
          {/* The 280px basis is what sends the heading below the photo on a phone. */}
          <h1 className="flex-[1_1_280px] min-w-0 font-semibold text-4xl text-slate-950">
            {t('greeting')}
            <span className="block text-slate-500 font-normal text-2xl mt-2">
              {t('subtitle')}
            </span>
          </h1>
        </div>
        <ul className="mt-7 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="px-3 py-[7px] border border-slate-300 rounded-full bg-white font-mono text-xs font-semibold text-slate-800"
            >
              {t(`tags.${tag}`)}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[19px] leading-[1.6] text-pretty text-slate-700">
          {t('intro')}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={`/${locale}/contact`}>{t('contactMe')}</ButtonLink>
          <CVButton locale={locale} variant="secondary" />
        </div>
      </section>

      <section className="mt-4">
        <SectionTitle>{t('articles')}</SectionTitle>
        <div>
          {posts.slice(0, 3).map((post) => {
            return (
              <ArticleLink
                key={post.slug}
                variant="home"
                href={`/${locale}${post.href}`}
                title={post.meta.title}
                date={post.date}
                category={post.meta.category}
                summary={post.meta.summary}
                locale={locale}
              />
            );
          })}
        </div>
        <ButtonLink href={`/${locale}/blog`} className="mt-8">
          {t('allArticles')}
        </ButtonLink>
      </section>
    </main>
  );
}
