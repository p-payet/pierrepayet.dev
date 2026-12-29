import { getTranslations, setRequestLocale } from 'next-intl/server';
import contacts from '@/app/data/contacts';
import { NewTabLabel } from '@/app/components/new-tab-label';
import { PageHeader } from '@/app/components/page-header';
import { Title } from '@/app/components/title';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('contact');

  return (
    <main>
      <PageHeader title={t('title')} />
      <section className="pb-8">
        <p className="text-lg mb-4">{t('description')}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contacts.map((contact) => {
            // It opens the mail application, not a tab.
            const isEmail = contact.link.startsWith('mailto:');
            return (
              <div className="flex flex-col" key={contact.method}>
                <Title as="h2" variant="tertiary">
                  {contact.method}
                </Title>
                {isEmail ? (
                  <a href={contact.link} className="text-slate-700">
                    {contact.label}
                  </a>
                ) : (
                  <a
                    href={contact.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group text-slate-700"
                  >
                    <NewTabLabel accent>{contact.label}</NewTabLabel>
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
