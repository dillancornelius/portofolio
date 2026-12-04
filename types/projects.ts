export type ProjectType = "Web App" | "Mobile App" | "Database" | "Data Analysis";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  type: ProjectType;
  year: string;
  role?: string;
  status?: string;
  links: { label: string; href: string }[];
  overview: string;
  decisions?: string[];
  stack: { group: string; items: string[] }[];
  learnings?: string;
};
