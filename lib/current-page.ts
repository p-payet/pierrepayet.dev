/**
 * Whether the link to `href` is the one of the page the visitor is on: that page itself, or a page
 * below it. Both are paths without the locale: `/blog/some-article` is under `/blog`.
 */
export function isCurrentPage(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}
