import { Certification } from '../types';

export const CERTIFICATIONS: Certification[] = [
  {
    id: "aws-sa",
    name: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2023",
    description: "Validation of distributed system design on AWS.",
    link: "#",
    category: "Cloud",
  },
  {
    id: "cka",
    name: "Certified Kubernetes Administrator (CKA)",
    issuer: "CNCF",
    date: "2024",
    description: "Proficiency in container orchestration and cluster management.",
    link: "#",
    category: "DevOps",
  },
  {
    id: "mongo",
    name: "MongoDB Developer Associate",
    issuer: "MongoDB",
    date: "2022",
    description: "Advanced data modeling and aggregation pipelines.",
    link: "#",
    category: "Development",
  },
];
