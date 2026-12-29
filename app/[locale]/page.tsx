import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getAllPosts } from '@/lib/articles';
import { ArticleLink } from '@/app/components/article-link';
import { SectionTitle } from '@/app/components/section-title';
import { Avatar } from '@/app/components/avatar';
import { type Locale } from '@/i18n/config';
import { ButtonLink } from '@/app/components/button-link';
import { CVButton } from '@/app/components/cv-button';
import { HxDiagram } from '@/app/components/hx-diagram';
import { MethodRow } from '@/app/components/method-row';
import { ProjectCard } from '@/app/components/project-card';
import { Testimonial } from '@/app/components/testimonial';
import clients from '@/app/data/clients';
import { maltUrl } from '@/app/data/contacts';
import testimonials from '@/app/data/testimonials';

type Props = {
  params: Promise<{ locale: Locale }>;
};

const tags = ['stack', 'craft', 'agents'] as const;
const methodRows = ['craft', 'agents', 'ownership'] as const;

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('home');
  const posts = await getAllPosts({
    includeDrafts: process.env.NODE_ENV === 'development',
    locale,
  });

  return (
    <main className="grid gap-14 pb-14">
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

      <section>
        <p
          id="clients"
          className="font-mono text-xs font-semibold text-slate-600"
        >
          {t('clients')}
        </p>
        {/* The lines between the cells are the background, seen through the gaps. */}
        <ul
          aria-labelledby="clients"
          className="mt-3.5 grid grid-cols-2 sm:grid-cols-3 gap-px overflow-hidden rounded-xl border border-slate-300 bg-slate-300"
        >
          {clients.map((client) => (
            <li
              key={client}
              className="px-3 py-4 bg-slate-50 text-center text-[15px] font-semibold tracking-[-0.01em] text-slate-800"
            >
              {client}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-4">
        <SectionTitle>{t('method.title')}</SectionTitle>
        <div>
          {methodRows.map((row) => (
            <MethodRow key={row} translationKey={row} />
          ))}
        </div>
        <ButtonLink href={`/${locale}/info`} className="mt-8">
          {t('method.background')}
        </ButtonLink>
      </section>

      <section className="mt-4">
        <SectionTitle>{t('projects.title')}</SectionTitle>
        {/* 272px: side by side, a card is wide enough for the caption of the diagram on one line. */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(272px,100%),1fr))] gap-4">
          <ProjectCard translationKey="ecotrace" href="https://ecotrace.app">
            <Image
              className="aspect-[1200/630] w-full rounded-lg border border-slate-300 object-cover"
              src="/projects/ecotrace-preview.png"
              alt={t('projects.ecotrace.preview')}
              width={1200}
              height={630}
              // Two cards side by side from 592px, which stop growing at 800px. Below 592px, one card as wide as the page.
              sizes="(min-width: 800px) 352px, (min-width: 592px) calc(50vw - 48px), calc(100vw - 56px)"
            />
          </ProjectCard>
          <ProjectCard translationKey="hx">
            <HxDiagram />
          </ProjectCard>
        </div>
      </section>

      <section className="mt-4">
        <SectionTitle>{t('testimonials.title')}</SectionTitle>
        <Testimonial translationKey={testimonials.featured} featured />
        <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-8 gap-y-6">
          {testimonials.others.map((testimonial) => (
            <Testimonial key={testimonial} translationKey={testimonial} />
          ))}
        </div>
        <ButtonLink
          href={maltUrl}
          variant="secondary"
          external
          className="mt-8"
        >
          {t('testimonials.readOnMalt')}
        </ButtonLink>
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
