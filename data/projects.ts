import data from "./projects.json";

export type Project = {
  slug: string;
  title: string;
  field: string;
  role: string;
  status: string;
  summary: string;
  problem?: string;
  process: string;
  tools: string[];
  result: string;
  image: string;
  alt: string;
  screenshots?: { src: string; label: string; width: number; height: number }[];
  demo?: string;
  figma?: string;
  repository?: string;
  videos?: string[];
};

export const projects: Project[] = data;
if (new Set(projects.map(p => p.slug)).size !== projects.length) {
  throw new Error("Slug proyek harus unik.");
}
