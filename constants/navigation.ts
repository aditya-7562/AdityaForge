import { SocialLink, NavItem } from '../types';

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "GitHub", url: "https://github.com/aditya-forge", icon: "github" },
  { platform: "LinkedIn", url: "https://linkedin.com/in/aditya-forge", icon: "linkedin" },
  { platform: "Email", url: "mailto:hello@adityaforge.com", icon: "mail" },
  { platform: "Resume", url: "/resume.pdf", icon: "file" },
];

export const NAV_ITEMS: NavItem[] = [
  { label: "Hero", href: "#hero" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "About", href: "#about" },
];
