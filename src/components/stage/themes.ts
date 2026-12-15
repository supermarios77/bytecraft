import type { Model } from "./models";

export const TYPE = "#f5f8ff"; // text on the stage

// The dark page below the stage.
export const PAGE = { paper: "#05070f", raised: "#0d1222", ink: "#e9efff", muted: "#98a2bd" };

// The huge name sits on `glow` and `field` (3:1 is enough at that size). Small text only
// sits on `deep`, which the stage fades to at the top and bottom (4.5:1). See themes.test.mjs.
// `accent` is the project's dot on the dark page.
export const THEMES: Record<Model | "none", { glow: string; field: string; deep: string; accent: string }> = {
  lens: { glow: "#6a63ff", field: "#4338e0", deep: "#2a21a8", accent: "#8b85ff" },
  beads: { glow: "#0b8791", field: "#076973", deep: "#055058", accent: "#3fd6d0" },
  pocket: { glow: "#1479e0", field: "#0a5cc2", deep: "#06428f", accent: "#4ea8ff" },
  eye: { glow: "#a23bd0", field: "#7a22a8", deep: "#531674", accent: "#d08bf0" },
  hourglass: { glow: "#0d8a55", field: "#08704a", deep: "#055135", accent: "#4fdc9a" },
  funnel: { glow: "#c22f6b", field: "#9c1f55", deep: "#6d143b", accent: "#f07fae" },
  people: { glow: "#6a63ff", field: "#4338e0", deep: "#2a21a8", accent: "#8b85ff" }, // the Hire us questions share the cobalt
  knot: { glow: "#6a63ff", field: "#4338e0", deep: "#2a21a8", accent: "#8b85ff" },
  plane: { glow: "#6a63ff", field: "#4338e0", deep: "#2a21a8", accent: "#8b85ff" },
  none: { glow: "#4a5266", field: "#363d4f", deep: "#1c212d", accent: "#98a2bd" },
};

// The field colour, with `--deep` for the shade laid over it.
export const wash = ({ glow, field, deep }: (typeof THEMES)["none"]) =>
  ({ "--deep": deep, "--field": `radial-gradient(ellipse 75% 70% at 55% 42%, ${glow}, ${field})` }) as Record<string, string>;

// Small text sits at the top and bottom, so only there does the colour deepen.
export const shade =
  "bg-[linear-gradient(to_bottom,var(--deep)_11%,transparent_23%,transparent_52%,var(--deep)_69%),var(--field)] " +
  "md:bg-[linear-gradient(to_bottom,var(--deep)_5%,transparent_18%,transparent_68%,var(--deep)_83%),var(--field)]";
