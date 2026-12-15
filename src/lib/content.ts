import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Project = {
  slug: string;
  body: string; // the story; live projects have a /lab page even when this is empty
  name: string;
  id: string;
  status: "building" | "shipped" | "archive";
  summary: string;
  caption?: string;
  intro?: string;
  home?: "featured" | "bench";
  homeArchive?: number; // position in the home page's archive names
  tagline?: string;
  image?: string;
  alt?: string;
  doodle?: "beads" | "robot";
  badge?: string;
  draft?: boolean;
  draftStory?: boolean;
  model?: "lens" | "beads" | "pocket"; // the 3D object on the home stage
  line?: string; // home stage sentence, when the summary is not enough
  facts?: { title: string; text: string }[]; // shipped apps: the /apps page
  appStore?: string;
};

export type Note = {
  slug: string;
  body: string;
  title: string;
  summary: string;
  date: string;
  project?: string;
  draft?: boolean;
};

export type SideQuest = {
  slug: string;
  name: string;
  summary: string;
  kind: "experiment" | "hackathon";
  status: "growing" | "submitted" | "binned";
  event?: string; // the hackathon, when there is one to name
  repo?: string;
  model?: "eye" | "hourglass" | "funnel";
  draft?: boolean;
};

// For made-up copy that lives in a page rather than in content/.
export const showDrafts = process.env.NODE_ENV !== "production";

const isProduction = () => process.env.NODE_ENV === "production";

function read<T extends { draft?: boolean }>(folder: string): T[] {
  const dir = path.join(process.cwd(), "content", folder);
  return readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(readFileSync(path.join(dir, file), "utf8"));
      return { ...data, slug: file.slice(0, -3), body: content.trim() } as unknown as T;
    })
    .filter((entry) => !(entry.draft && isProduction()));
}

export function getProjects() {
  return read<Project>("projects")
    .map((p) => (p.draftStory && isProduction() ? { ...p, body: "" } : p))
    .sort((a, b) => a.id.localeCompare(b.id));
}

export function getNotes() {
  return read<Note>("notes").sort((a, b) => b.date.localeCompare(a.date));
}

export function getSideQuests() {
  const order = ["growing", "submitted", "binned"];
  return read<SideQuest>("side-quests").sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status));
}
