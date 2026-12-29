import Link from 'next/link';
import clsx from 'clsx';
import { NewTabLabel } from '@/app/components/new-tab-label';

interface Props {
  children: string;
  href: string;
  /** `primary` is the black pill, `secondary` the outlined one. */
  variant?: 'primary' | 'secondary';
  /** Opens a new tab, and ends with a `↗` instead of the `→` of a `primary` button. */
  external?: boolean;
  className?: string;
}

const pill = 'inline-block font-mono text-xs font-semibold rounded-full';

const classNames = {
  primary: `group bg-slate-950 hover:bg-slate-800 transition-colors ${pill} px-8 py-3 text-white`,
  // 11px and the 1px border: the same height as the primary button.
  secondary: `group ${pill} border border-slate-950 px-8 py-[11px] text-slate-950`,
};

/** A link that looks like a button. */
export function ButtonLink({
  children,
  href,
  variant = 'primary',
  external = false,
  className,
}: Props) {
  const classes = clsx(classNames[variant], className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        <NewTabLabel>{children}</NewTabLabel>
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {variant === 'primary' && (
        <>
          {' '}
          <span className="inline-block group-hover:translate-x-2 transition-transform">
            →
          </span>
        </>
      )}
    </Link>
  );
}
