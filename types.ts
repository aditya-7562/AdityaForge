export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  problem: string;
  solution: string;
  architecture: string;
  outcome: string;
  liveLink?: string;
  repoLink?: string;
  imageUrl: string;
  featured: boolean;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  description: string;
  link: string;
  category: 'Cloud' | 'DevOps' | 'Development' | 'Academic';
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: 'github' | 'linkedin' | 'mail' | 'file';
}

export interface NavItem {
  label: string;
  href: NavItemHref;
}

export type NavItemHref = '#hero' | '#projects' | '#skills' | '#experience' | '#certifications' | '#about';
export type Theme = 'light' | 'dark';