import { Link } from '@/i18n/navigation';

/** The site's name in the header, linking to Home. Not a heading: the `h1` belongs to each page. */
export function Brand() {
  return (
    <Link
      href="/"
      className="content-center text-base font-mono font-semibold text-slate-950"
    >
      Pierre Payet
    </Link>
  );
}
