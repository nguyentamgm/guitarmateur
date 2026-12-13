/** Theory's routes, all under /theory. Pure: parsing and links only, no history access. */

export const BASE = '/theory';

export type Route =
  | { readonly page: 'path' }
  | { readonly page: 'library' }
  | { readonly page: 'concepts' }
  | { readonly page: 'arpeggios' }
  | { readonly page: 'arpeggio'; readonly slug: string }
  | { readonly page: 'legato' }
  | { readonly page: 'legatoExercise'; readonly slug: string }
  | { readonly page: 'session'; readonly slug: string }
  | { readonly page: 'lesson'; readonly slug: string }
  | { readonly page: 'notFound'; readonly path: string };

/** The library page's path segment. */
export const LIBRARY_SLUG = 'library';

/** The concepts glossary page's path segment; no lesson may use it as a slug. */
export const CONCEPTS_SLUG = 'concepts';

/** The arpeggios appendix path segment; no lesson may use it as a slug. */
export const ARPEGGIOS_SLUG = 'arpeggios';

/** The legato practice path segment; no lesson may use it as a slug. */
export const LEGATO_SLUG = 'legato';

/** Prefix segment for session routes: /theory/s/<slug>. */
export const SESSION_PREFIX = 's';

/**
 * Routes:
 * - `/theory`, `/theory/` → `path`
 * - `/theory/library` → `library`
 * - `/theory/concepts` → `concepts`
 * - `/theory/arpeggios` → `arpeggios`
 * - `/theory/arpeggios/<slug>` → `arpeggio` when isArpeggio(slug), else `notFound`
 * - `/theory/legato` → `legato`
 * - `/theory/legato/<slug>` → `legatoExercise` when isLegato(slug), else `notFound`
 * - `/theory/s/<slug>` → `session` when isSession(slug), else `notFound`
 * - `/theory/s` alone → `notFound`
 * - `/theory/<slug>` → `lesson` when isLesson(slug), else `notFound`
 */
export function parseRoute(
  pathname: string,
  isLesson: (slug: string) => boolean,
  isSession: (slug: string) => boolean = () => false,
  isArpeggio: (slug: string) => boolean = () => false,
  isLegato: (slug: string) => boolean = () => false,
): Route {
  const rest = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : null;
  if (rest === null || (rest !== '' && !rest.startsWith('/'))) return { page: 'notFound', path: pathname };
  const slug = rest.replace(/^\/+|\/+$/g, '');
  if (slug === '') return { page: 'path' };
  if (slug === LIBRARY_SLUG) return { page: 'library' };
  if (slug === CONCEPTS_SLUG) return { page: 'concepts' };
  if (slug === ARPEGGIOS_SLUG) return { page: 'arpeggios' };
  if (slug.startsWith(`${ARPEGGIOS_SLUG}/`)) {
    const arpSlug = slug.slice(ARPEGGIOS_SLUG.length + 1);
    return isArpeggio(arpSlug) ? { page: 'arpeggio', slug: arpSlug } : { page: 'notFound', path: pathname };
  }
  if (slug === LEGATO_SLUG) return { page: 'legato' };
  if (slug.startsWith(`${LEGATO_SLUG}/`)) {
    const exerciseSlug = slug.slice(LEGATO_SLUG.length + 1);
    return isLegato(exerciseSlug) ? { page: 'legatoExercise', slug: exerciseSlug } : { page: 'notFound', path: pathname };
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
    case 'arpeggios':
      return `${BASE}/${ARPEGGIOS_SLUG}`;
    case 'arpeggio':
      return `${BASE}/${ARPEGGIOS_SLUG}/${route.slug}`;
    case 'legato':
      return `${BASE}/${LEGATO_SLUG}`;
    case 'legatoExercise':
      return `${BASE}/${LEGATO_SLUG}/${route.slug}`;
    case 'session':
      return `${BASE}/${SESSION_PREFIX}/${route.slug}`;
    case 'lesson':
      return `${BASE}/${route.slug}`;
    case 'notFound':
      return route.path;
  }
}
