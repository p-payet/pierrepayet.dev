import { getTranslations, setRequestLocale } from 'next-intl/server';
import experiences from '@/app/data/experiences';
import { PageHeader } from '@/app/components/page-header';
import { SectionTitle } from '@/app/components/section-title';
import { Experience } from '@/app/components/experience';
import { CVButton } from '@/app/components/cv-button';

type Props = {
  params: Promise<{ locale: string }>;
};

const paragraphs = [
  'paragraph1',
  'paragraph2',
  'paragraph3',
  'paragraph4',
  'paragraph5',
  'paragraph6',
  'paragraph7',
] as const;

export default async function InfoPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('info');

  return (
    <main className="px-4 md:px-0">
      <PageHeader title={t('title')} />
      <section className="pb-8 prose prose-lg">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>
            {t.rich(paragraph, {
              strong: (chunks) => <strong>{chunks}</strong>,
            })}
          </p>
        ))}
      </section>

      <CVButton locale={locale} variant="secondary" />

      <section className="pt-13 pb-16">
        <SectionTitle>{t('experiences')}</SectionTitle>

        {/* -mt-4: with the padding of the first row, its logo is 32px below the heading. */}
        <div className="-mt-4 divide-y divide-slate-200">
          {experiences.map((experience) => (
            <Experience
              key={experience.company}
              company={experience.company}
              roleKey={experience.roleKey}
              startDate={experience.startDate}
              endDate={experience.endDate}
              logo={experience.logo}
              locale={locale}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
