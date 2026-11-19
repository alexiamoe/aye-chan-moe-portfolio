export type ProjectLink = { label: string; href: string };

export type ProjectSummary = {
  slug: string;
  file: string;
  title: string;
  kind: string;
  tagline: string;
  tags: string[];
  cover: string;
  /** One link per project: a Figma file or a GitHub repository. Leave empty to hide. */
  links?: ProjectLink[];
};

export function linksFor(slug: string): ProjectLink[] {
  return projects.find((p) => p.slug === slug)?.links ?? [];
}

export const projects: ProjectSummary[] = [
  {
    slug: "pikfolio",
    file: "001",
    title: "Pikfolio",
    kind: "Full-stack photography portfolio platform",
    tagline: "A photography portfolio that gives creators more control over how their work is presented.",
    tags: ["Next.js", "TypeScript", "Supabase", "Agile / Scrum"],
    cover: "/projects/pikfolio/cover.png",
    links: [{ label: "View on GitHub", href: "https://github.com/TwilightAlpha/Pikfolio-beta" }],
  },
  {
    slug: "careerlift",
    file: "002",
    title: "CareerLift",
    kind: "Personalized career discovery platform",
    tagline: "Making career discovery feel personal, not overwhelming.",
    tags: ["Figma", "UI/UX", "Product Design", "Mobile"],
    cover: "/projects/careerlift/cover.png",
    links: [
      {
        label: "View in Figma",
        href: "https://www.figma.com/design/cvjvyP51ytXo7h5rxpRCPp/CP1403?node-id=0-1&t=6ZhsrDg6jyUmGXhZ-1",
      },
    ],
  },
  {
    slug: "game-museum",
    file: "003",
    title: "Game Museum Kiosk",
    kind: "Interactive physical–digital experience",
    tagline: "Turning a visitor's phone into a game controller.",
    tags: ["Raspberry Pi", "WebSockets", "Pixel UI"],
    cover: "/projects/game-museum/cover.png",
    links: [{ label: "View on GitLab", href: "https://gitlab.com/jcus-sst/jcus-games-museum-kiosk" }],
  },
  {
    slug: "itinera",
    file: "004",
    title: "Itinera",
    kind: "Mobile travel planning application",
    tagline: "Planning the day and the budget in one travel experience.",
    tags: ["Mobile", "Jetpack Compose", "Shared state"],
    cover: "/projects/itinera/cover.png",
    links: [{ label: "View on GitHub", href: "https://github.com/alexiamoe/Mobile_Computing_Itenera_APP" }],
  },
];

export function nextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
