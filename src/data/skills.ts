import { Cloud, Code2, Database, Layers } from "lucide-react";
import type { SkillCategory } from "@/data/types";

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    icon: Code2,
    skills: [
      { name: "TypeScript", isPrimary: true },
      { name: "JavaScript", isPrimary: true },
      { name: "Go", isPrimary: true },
      { name: "Python", isPrimary: false },
      { name: "SQL", isPrimary: false },
      { name: "HTML", isPrimary: false },
      { name: "CSS", isPrimary: false },
    ],
  },
  {
    name: "Frontend",
    icon: Layers,
    skills: [
      { name: "React", isPrimary: true },
      { name: "Next.js", isPrimary: true },
      { name: "Astro", isPrimary: true },
      { name: "TanStack", isPrimary: false },
      { name: "Tailwind CSS", isPrimary: false },
    ],
  },
  {
    name: "Backend",
    icon: Database,
    skills: [
      { name: "Node.js", isPrimary: true },
      { name: "REST APIs", isPrimary: false },
      { name: "PostgreSQL", isPrimary: true },
      { name: "OAuth", isPrimary: false },
      { name: "Stripe", isPrimary: false },
      { name: "Express", isPrimary: false },
      { name: "MongoDB", isPrimary: false },
      { name: "MySQL", isPrimary: false },
      { name: "Supabase", isPrimary: false },
    ],
  },
  {
    name: "Cloud & Tools",
    icon: Cloud,
    skills: [
      { name: "AWS", isPrimary: false },
      { name: "Docker", isPrimary: false },
      { name: "Kubernetes", isPrimary: false },
      { name: "Terraform", isPrimary: false },
      { name: "CI/CD", isPrimary: false },
      { name: "Linux", isPrimary: false },
    ],
  },
];
