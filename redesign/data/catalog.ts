import raw from "./projects.json";
import type { Domain } from "./domains";
export type Art = {
  src: string;
  preview?: string;
  alt: string;
  width: number;
  height: number;
};
export type Project = {
  id: string;
  slug: string;
  title: string;
  domain: Domain;
  category: string;
  description: string;
  cover: Art;
  gallery: Art[];
  role: string | null;
  stack: string[];
  sections: { title: string; body: string }[];
  links: { label: string; href: string }[];
  featured: boolean;
  status: string;
  order: number;
};
export const projects = (raw as Project[])
  .filter((p) => p.status === "published")
  .sort((a, b) => a.order - b.order);
export const casePath = (p: Project) => "/work/projects/" + p.slug;
