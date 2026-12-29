const site = (id: string) => `https://kipit-labs.github.io/${id}/`;
const source = (id: string) => `https://github.com/kipit-labs/${id}`;

type Project = {
  id: string;
  /** Shown instead of the id. */
  name?: string;
  /** Page colour in light mode, text colour in dark mode. */
  bright: string;
  /** Page colour in dark mode, text colour in light mode. */
  dark: string;
  /** Text colours, for a pair that isn't readable swapped. */
  onBright?: string;
  onDark?: string;
  website?: string;
  demo?: string;
  npm?: string;
  source?: string;
};

/**
 * The showcased projects, in page order. The colours are exactly those of each project's logo (public/logos).
 * Texts are in messages/*.json under projects.<id>; pictures in public/projects.
 */
export const projects: Project[] = [
  { id: "kipitiny", bright: "#f5c518", dark: "#0f1e3a", website: site("kipitiny"), demo: `${site("kipitiny")}demo/`, source: source("kipitiny") },
  { id: "kipitrek", bright: "#ff6b4a", dark: "#1a2b22", website: "https://kipitrek.mathieuhoyer.fr", source: source("kipitrek") },
  { id: "kipitfit", bright: "#3dd6b0", dark: "#2a1a2e", website: site("kipitfit"), source: source("kipitfit") },
  { id: "kipitchat", bright: "#ff9f1c", dark: "#2e2114", website: site("kipitchat"), source: source("kipitchat") },
  { id: "kipitspend", bright: "#a3e635", dark: "#1c2410", website: site("kipitspend"), source: source("kipitspend") },
  { id: "kipitshare", bright: "#38bdf8", dark: "#0c2533", website: site("kipitshare"), source: source("kipitshare") },
  { id: "kipitid", bright: "#ff4fa3", dark: "#2e1526", website: site("kipitid"), source: source("kipitid") },
  { id: "kipitidy", bright: "#8b5cf6", onBright: "#0b0818", dark: "#1a1530", onDark: "#a78bfa", npm: "https://www.npmjs.com/package/@kipit-labs/kipitidy", source: source("kipitidy") },
  {
    id: "showmiere",
    name: "Showmière",
    bright: "#d41f3a",
    onBright: "#fff1d6",
    dark: "#3a060e",
    onDark: "#f2a900",
    website: "https://showmiere.fr",
    demo: "https://showmiere.fr/demo",
  },
];

/** The CSS variables behind the page's two colours (src/app/globals.css). */
export const toneOf = ({ bright, dark, onBright = dark, onDark = bright }: Project) => ({
  "--bright": bright,
  "--on-bright": onBright,
  "--dark": dark,
  "--on-dark": onDark,
});
