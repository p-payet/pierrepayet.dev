import Link from 'next/link';
import clsx from 'clsx';

interface Props {
  children: React.ReactNode;
  href: string;
  /** `primary` has an arrow and stays on the site; `secondary` opens something outside the pages. */
  variant?: 'primary' | 'secondary';
  newTab?: boolean;
  /** Ends a `secondary` button with a `↗`, for a link that leaves the site. */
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
  newTab = false,
  external = false,
  className,
}: Props) {
  const classes = clsx(classNames[variant], className);
  const content =
    variant === 'primary' ? (
      <>
        {children}{' '}
        <span className="inline-block group-hover:translate-x-2 transition-transform">
          →
        </span>
      </>
    ) : (
      <>
        {children}
        {external && (
          <span
            aria-hidden="true"
            className="inline-block ml-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
          >
            ↗
          </span>
        )}
      </>
    );

  if (newTab || external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
