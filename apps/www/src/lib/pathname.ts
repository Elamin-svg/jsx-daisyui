/** Path without a trailing slash, so links compare the same in dev and build. */
export function normalizePathname(pathname: string): string {
  return pathname.replace(/\.html$/, "").replace(/\/+$/, "") || "/";
}
