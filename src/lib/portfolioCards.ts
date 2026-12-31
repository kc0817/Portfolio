import { getCollection, type CollectionEntry } from 'astro:content';
import type { CardPreview } from '../components/ProjectCard.astro';
import hrcRobot from '../assets/robotics/hrc-robot.png';
import { PORTFOLIO_ORDER } from './portfolioOrder';
import { cardOf } from './projectMedia';
import { sectionUrl, url } from './site';

/**
 * Work with no page yet: a card that links nowhere. When one gets a page, delete its
 * entry here and put the project's id in its place in `PORTFOLIO_ORDER`. A card with
 * no photo shows its `mark`; add `image` and `alt` when there is one.
 */
export const PREVIEWS: Record<string, CardPreview> = {
  part: {
    title: 'Visual Odometry Drone Localization',
    org: 'PART (Purdue Aerial Robotics Team)',
    period: '2026–Present',
    line: 'Implementing pyramidal Lucas-Kanade algorithm in Rust to enhance Kalman filter localization estimates.',
    orgUrl: 'https://www.purdueaerial.com/',
    video: cardOf('part'),
  },
  hrc: {
    title: 'Purdue Humanoid Robot Club',
    org: 'HRC (Humanoid Robotics Club)',
    period: '2026–Present',
    line: "Built a ROS 2 node with MuJoCo simulation to test the club's humanoid walking policy, and trained a walking policy for a 12-DOF quadruped.",
    orgUrl: 'https://www.humanoidrobot.club/',
    image: hrcRobot,
    alt: 'The Humanoid Robot Club logo: a smiling orange robot head with a gear for one eye.',
    logo: true,
  },
};

export type PortfolioCard = {
  /** Also the card's `id` on the home page. */
  id: string;
  title: string;
  /** The project's page, or its card on the home page when it has none. */
  href: string;
} & (
  | { project: CollectionEntry<'projects'>; preview?: never }
  | { preview: CardPreview; project?: never }
);

/** The home page's cards in order. The grid and the top bar's menu both read this. */
export async function getPortfolioCards(): Promise<PortfolioCard[]> {
  const published = await getCollection('projects', ({ data }) => !data.draft);

  return PORTFOLIO_ORDER.map((id) => {
    const preview = PREVIEWS[id];
    if (preview) return { id, title: preview.title, href: sectionUrl(id), preview };

    const project = published.find((p) => p.id === id);
    if (!project) {
      throw new Error(
        `PORTFOLIO_ORDER lists "${id}", but no preview or published project has that id. ` +
          `Either the file was renamed or it is still draft: true. ` +
          `Published ids: ${published.map((p) => p.id).join(', ')}`,
      );
    }
    return {
      id,
      title: project.data.cardTitle ?? project.data.title,
      href: url(`/projects/${id}`),
      project,
    };
  });
}
