/**
 * The order of the home page's cards, left to right and top to bottom. This is the
 * only place it is set: the home page grid and the top bar's menu both follow it.
 *
 * An entry is either a project's id (its file name in `src/content/projects`) or the
 * key of a card with no page, defined in `PREVIEWS` in `portfolioCards.ts`.
 */
export const PORTFOLIO_ORDER: readonly string[] = [
  'robotic-arm',
  'part',
  'hrc',
  'autoomr',
  'ballistic-physics-solver',
  'vision-piece-collection',
];
