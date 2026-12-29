'use client';

import { useTranslations } from 'next-intl';
import clsx from 'clsx';
import { Link, usePathname } from '@/i18n/navigation';
import { isCurrentPage } from '@/lib/current-page';
import { Brand } from './brand';
import { LanguageSwitcher } from './language-switcher';

export function Navbar() {
  const t = useTranslations('navigation');
  const pathname = usePathname();

  const menuItems = [
    { title: t('info'), href: '/info' },
    { title: t('blog'), href: '/blog' },
    { title: t('contact'), href: '/contact' },
  ];

  return (
    <header className="pt-8 md:pt-16 pb-16 px-4 md:px-0 justify-between hidden sm:flex">
      <Brand />
      <nav className="flex items-center gap-6">
        {menuItems.map((menuItem) => {
          const isCurrent = isCurrentPage(pathname, menuItem.href);
          return (
            <Link
              key={menuItem.title}
              href={menuItem.href}
              aria-current={isCurrent ? 'page' : undefined}
              className={clsx(
                'text-950 text-sm tracking-tighter font-mono font-semibold',
                isCurrent &&
                  'underline decoration-2 decoration-accent underline-offset-8'
              )}
            >
              {menuItem.title}
            </Link>
          );
        })}
        <LanguageSwitcher />
      </nav>
    </header>
  );
}
