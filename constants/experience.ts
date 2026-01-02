import { Experience } from '../types';

export const EXPERIENCE: Experience[] = [
  {
    id: "tech-innovations",
    company: "Tech Innovations Inc.",
    role: "Senior Software Engineer",
    period: "2022 - Present",
    description: [
      "Architected and led the migration of a monolithic legacy application to microservices using Go and gRPC, reducing deployment time by 40% and improving system reliability.",
      "Mentored a team of 3 junior engineers, establishing code review standards and CI/CD best practices that increased code quality metrics.",
      "Optimized high-traffic database queries for the core analytics engine, improving response times by 200ms and reducing infrastructure costs."
    ],
    skills: ["Go", "Kubernetes", "PostgreSQL", "System Design"]
  },
  {
    id: "creative-solutions",
    company: "Creative Solutions Ltd.",
    role: "Software Engineer",
    period: "2020 - 2022",
    description: [
      "Developed and maintained critical features for the core SaaS product using React and Node.js, serving 50k+ daily active users.",
      "Implemented a real-time notification system using WebSockets, increasing user engagement by 15%.",
      "Collaborated effectively with product managers to define feature specifications, consistently delivering ahead of sprint deadlines."
    ],
    skills: ["React", "Node.js", "Redis", "AWS"]
  }
];
