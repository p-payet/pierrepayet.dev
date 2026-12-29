import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ButtonLink } from '@/app/components/button-link';

interface Props {
  locale: string;
  variant?: 'primary' | 'secondary';
}

export async function CVButton({ locale, variant }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations('info');

  const cvFileName = `CV-Pierre-Payet-fullstack-software-engineer-${locale === 'fr' ? 'FR' : 'EN'}.pdf`;

  return (
    <ButtonLink href={`/cv/${cvFileName}`} variant={variant} external>
      {t('viewCV')}
    </ButtonLink>
  );
}
