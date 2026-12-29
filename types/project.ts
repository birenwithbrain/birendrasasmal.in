export type ProjectStatus = "In Progress" | "Experiment" | "Completed";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectCaseStudy {
  architecture: string[];
  implementation: string[];
  challenges: string[];
  outcomes?: string[];
  lessonsLearned?: string[];
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  contribution: string[];
  technologies: string[];
  status: ProjectStatus;
  date: string;
  displayDate?: string;
  featured: boolean;
  links: ProjectLink[];
  caseStudy: ProjectCaseStudy;
}
