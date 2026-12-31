/**
 * Every fact about Kevin lives here. Nothing in this file is inferred — it is
 * what he confirmed during setup.
 */
export const SITE = {
  name: 'Kevin Chen',
  /** The home page's browser tab and link-preview title. */
  tabTitle: 'Kevin Chen | CS + AI @ Purdue',
  /** The hero's one line under the name. */
  intro:
    "Hi, I'm Kevin, a computer science and AI undergrad at Purdue University, and below are some projects I've undertaken.",
  descriptor: 'Purdue CS undergrad exploring robotics and computer science',
  school: 'Purdue University',
  gradYear: 2030,
  email: 'kevinjkchen17@gmail.com',
  /** Links that leave the site open in a new tab; links between its own pages and
   *  sections stay in the same one. */
  github: 'https://github.com/kc0817',
  linkedin: 'https://www.linkedin.com/in/kevinchen0817',
  /** A file in `public/`. Pass it through `url()`, since the site is served from a
   *  subpath. Replace the PDF under the same name to update it everywhere. */
  resume: '/Kevin-Chen-Resume.pdf' as string | null,
} as const;

/**
 * The in-page destinations the nav points at. Ids rather than paths, because
 * all of them live on the home page now — there is nowhere else to go. `SiteHeader`
 * turns these into bare fragments on the home page (so they scroll) and absolute
 * links anywhere else (so they navigate), and its scroll-spy reads the same ids
 * back off the document, so the nav and the sections cannot drift apart.
 */
export const SECTIONS = [
  { id: 'about', label: 'About Me' }, // the hero
  { id: 'work', label: 'Portfolio' },
  { id: 'more', label: 'Archived' },
] as const;

/** Resolve a path against Astro's configured base so links survive a domain move. */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}` || '/';
}

/**
 * An absolute link to a section of the home page — the form to use from any page
 * that is not the home page, since a bare fragment there would just look for the
 * id in the wrong document.
 *
 * Takes any id on the home page, not only the two in `SECTIONS`: the project pages'
 * eyebrows point at a division (`/#robotics`), which is a section of the portfolio
 * rather than a nav destination.
 *
 * The header is the one caller that does not always want this — on the home page it
 * emits the bare fragment instead, so the link scrolls rather than reloading.
 */
export function sectionUrl(id: string): string {
  return `${url('/').replace(/\/$/, '')}/#${id}`;
}

export const LINK_LABELS: Record<string, string> = {
  demo: 'Play the demo',
  repo: 'Source',
  video: 'Watch',
  paper: 'Read the writeup',
  site: 'Visit',
};
