/** Theory's routes, all under /theory. Pure: parsing and links only, no history access. */

export const BASE = '/theory';

export type Route =
  | { readonly page: 'path' }
  | { readonly page: 'library' }
  | { readonly page: 'concepts' }
  | { readonly page: 'review' }
  | { readonly page: 'arpeggios' }
  | { readonly page: 'arpeggio'; readonly slug: string }
  | { readonly page: 'session'; readonly slug: string }
  | { readonly page: 'lesson'; readonly slug: string }
  | { readonly page: 'notFound'; readonly path: string };

/** The library page's path segment. */
export const LIBRARY_SLUG = 'library';

/** The concepts glossary page's path segment; no lesson may use it as a slug. */
export const CONCEPTS_SLUG = 'concepts';

/** The review page's path segment; no lesson may use it as a slug. */
export const REVIEW_SLUG = 'review';

/** The arpeggios appendix path segment; no lesson may use it as a slug. */
export const ARPEGGIOS_SLUG = 'arpeggios';

/** Prefix segment for session routes: /theory/s/<slug>. */
export const SESSION_PREFIX = 's';

/**
 * Routes:
 * - `/theory`, `/theory/` → `path`
 * - `/theory/library` → `library`
 * - `/theory/concepts` → `concepts`
 * - `/theory/review` → `review`
 * - `/theory/arpeggios` → `arpeggios`
 * - `/theory/arpeggios/<slug>` → `arpeggio` when isArpeggio(slug), else `notFound`
 * - `/theory/s/<slug>` → `session` when isSession(slug), else `notFound`
 * - `/theory/s` alone → `notFound`
 * - `/theory/<slug>` → `lesson` when isLesson(slug), else `notFound`
 */
export function parseRoute(
  pathname: string,
  isLesson: (slug: string) => boolean,
  isSession: (slug: string) => boolean = () => false,
  isArpeggio: (slug: string) => boolean = () => false,
): Route {
  const rest = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : null;
  if (rest === null || (rest !== '' && !rest.startsWith('/'))) return { page: 'notFound', path: pathname };
  const slug = rest.replace(/^\/+|\/+$/g, '');
  if (slug === '') return { page: 'path' };
  if (slug === LIBRARY_SLUG) return { page: 'library' };
  if (slug === CONCEPTS_SLUG) return { page: 'concepts' };
  if (slug === REVIEW_SLUG) return { page: 'review' };
  if (slug === ARPEGGIOS_SLUG) return { page: 'arpeggios' };
  if (slug.startsWith(`${ARPEGGIOS_SLUG}/`)) {
    const arpSlug = slug.slice(ARPEGGIOS_SLUG.length + 1);
    return isArpeggio(arpSlug) ? { page: 'arpeggio', slug: arpSlug } : { page: 'notFound', path: pathname };
  }
  if (slug === SESSION_PREFIX) return { page: 'notFound', path: pathname };
  if (slug.startsWith(`${SESSION_PREFIX}/`)) {
    const sessionSlug = slug.slice(SESSION_PREFIX.length + 1);
    return isSession(sessionSlug) ? { page: 'session', slug: sessionSlug } : { page: 'notFound', path: pathname };
  }
  return isLesson(slug) ? { page: 'lesson', slug } : { page: 'notFound', path: pathname };
}

export function hrefFor(route: Route): string {
  switch (route.page) {
    case 'path':
      return BASE;
    case 'library':
      return `${BASE}/${LIBRARY_SLUG}`;
    case 'concepts':
      return `${BASE}/${CONCEPTS_SLUG}`;
    case 'review':
      return `${BASE}/${REVIEW_SLUG}`;
    case 'arpeggios':
      return `${BASE}/${ARPEGGIOS_SLUG}`;
    case 'arpeggio':
      return `${BASE}/${ARPEGGIOS_SLUG}/${route.slug}`;
    case 'session':
      return `${BASE}/${SESSION_PREFIX}/${route.slug}`;
    case 'lesson':
      return `${BASE}/${route.slug}`;
    case 'notFound':
      return route.path;
  }
}
