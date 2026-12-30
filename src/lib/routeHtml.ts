import { ALL_MENU_DESTINATIONS } from '../data/menuConfig.ts';
import { PROFILE_DATA } from '../data/profileData.ts';
import { PRIMARY_CONTACT } from '../data/socialLinksData.ts';
import { pageMetaFor } from './pageMeta.ts';

const SITE_URL = 'https://pritesh.pages.dev';

export const PRERENDERED_ROUTES = ['/', '/menu', ...ALL_MENU_DESTINATIONS.map((d) => d.route)];

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const link = (href: string, text: string) => `<li><a href="${escapeHtml(href)}">${escapeHtml(text)}</a></li>`;

/** What visitors and crawlers without JavaScript read. */
function noscriptBody(route: string): string {
  const { title, description } = pageMetaFor(route);
  return `
      <h1>${escapeHtml(title)}</h1>
      <p>${escapeHtml(description)}</p>
      <h2>${escapeHtml(PROFILE_DATA.nameLines.join(' '))}</h2>
      <p>${escapeHtml(PROFILE_DATA.headline)} ${escapeHtml(PROFILE_DATA.about)}</p>
      <ul>${PROFILE_DATA.facts.map((f) => `<li>${escapeHtml(`${f.label}: ${f.value}`)}</li>`).join('')}</ul>
      <ul>${PROFILE_DATA.projects.map((p) => `<li>${escapeHtml(p.summary)}</li>`).join('')}</ul>
      <ul>${ALL_MENU_DESTINATIONS.map((d) => link(`.${d.route}`, pageMetaFor(d.route).title)).join('')}</ul>
      <ul>${link(PRIMARY_CONTACT.githubUrl, 'GitHub')}${link(PRIMARY_CONTACT.linkedinUrl, 'LinkedIn')}${link(PRIMARY_CONTACT.xUrl, 'X')}</ul>
      <p>The interactive version of this portfolio needs JavaScript.</p>
    `;
}

/** The built index.html with one route's own title, description, canonical URL and text. */
export function routeHtml(html: string, route: string): string {
  const { title, description } = pageMetaFor(route);
  const url = SITE_URL + route;

  const swap = (page: string, pattern: RegExp, value: string) => {
    if (!pattern.test(page)) throw new Error(`routeHtml: ${pattern} not found in index.html`);
    return page.replace(pattern, (_match, before: string, after: string) => before + value + after);
  };
  const meta = (key: string) => new RegExp(`(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*(")`);

  let page = swap(html, /(<title>)[^<]*(<\/title>)/, escapeHtml(title));
  page = swap(page, /(<link rel="canonical" href=")[^"]*(")/, url);
  page = swap(page, /(<noscript>)[\s\S]*?(<\/noscript>)/, noscriptBody(route));
  for (const key of ['og:url', 'twitter:url']) page = swap(page, meta(key), url);
  for (const key of ['og:title', 'twitter:title']) page = swap(page, meta(key), escapeHtml(title));
  for (const key of ['description', 'og:description', 'twitter:description']) {
    page = swap(page, meta(key), escapeHtml(description));
  }
  return page;
}
