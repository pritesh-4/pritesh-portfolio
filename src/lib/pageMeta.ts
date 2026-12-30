import { ALL_MENU_DESTINATIONS } from '../data/menuConfig.ts';

/**
 * Per-route document metadata.
 *
 * The single-page app replaces the whole view on navigation, so the static
 * `<title>` and description in `index.html` would otherwise stay identical on
 * every screen. Each destination gets its own tab title (and description) so
 * history entries, bookmarks, and assistive tooling can tell the screens apart.
 */

export interface PageMeta {
  title: string;
  description: string;
}

const SITE_NAME = 'Pritesh Jena';

const DEFAULT_DESCRIPTION =
  'Portfolio of Pritesh Jena, a full-stack developer and AI builder studying at NIT Rourkela. See his projects, skills, experience and résumé in an interactive Persona 3 Reload style site.';

const STATIC_META: Record<string, PageMeta> = {
  '/': {
    title: `${SITE_NAME} — Full-Stack Developer & AI Builder | Portfolio`,
    description: DEFAULT_DESCRIPTION,
  },
  '/menu': {
    title: `Main Menu — ${SITE_NAME}`,
    description:
      'Enter the Persona 3 Reload portfolio hub: open a dossier or run the command terminal.',
  },
};

// The game labels (ITEM, EQUIP, QUEST) mean nothing in a search result.
const SEARCH_TITLES: Record<string, string> = {
  '/about': `About ${SITE_NAME} — Full-Stack Developer at NIT Rourkela`,
  '/tools': `Skills and Tools — ${SITE_NAME}`,
  '/resume': `Résumé and Education — ${SITE_NAME}`,
  '/experience': `Experience — ${SITE_NAME}`,
  '/projects': `Projects — ${SITE_NAME}`,
  '/stats': `GitHub Stats — ${SITE_NAME}`,
  '/contact': `Contact ${SITE_NAME}`,
  '/system': `Settings — ${SITE_NAME}`,
};

// The seven arc destinations plus the SYSTEM shortcut, keyed by route.
const MENU_META: Record<string, PageMeta> = Object.fromEntries(
  ALL_MENU_DESTINATIONS.map((item) => [
    item.route,
    {
      title: SEARCH_TITLES[item.route] ?? `${item.label} — ${SITE_NAME}`,
      description: `${SITE_NAME}’s portfolio. ${item.description}`,
    },
  ])
);

const NOT_FOUND: PageMeta = {
  title: `404 // Dark Hour Anomaly — ${SITE_NAME}`,
  description:
    'This route is not part of the Persona 3 Reload portfolio. Return to the main menu to continue.',
};

export function pageMetaFor(pathname: string): PageMeta {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return STATIC_META[normalized] ?? MENU_META[normalized] ?? NOT_FOUND;
}
