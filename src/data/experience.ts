import type { Experience } from "@/data/types";

const experiences: Experience[] = [
  {
    slug: "last9",
    title: "Software Engineer",
    company: "Last9",
    companyUrl: "https://last9.io",
    period: "Dec 2024 - Present",
    isCurrent: true,
    summary:
      "Building product features end to end at an observability company, including AI tools, billing, access control and alerting.",
    responsibilities: [
      "Improved the speed and OAuth sign-in of Last9's open-source MCP server, which connects AI tools like Claude and Cursor to monitoring data.",
      "Built the first version of LLM-powered log search, letting users find logs by asking in plain English.",
      "Designed and built usage-based billing with Stripe, covering checkout, plans, payments and usage tracking.",
      "Led the migration of a workflow automation product to a multi-tenant architecture, replacing separate deployments for each customer.",
      "Redesigned the log settings feature end to end, so multiple users can make changes without overwriting each other's work.",
      "Rebuilt role-based access control (RBAC) across the Go backend API, with permissions defined per endpoint.",
      "Added threaded Slack alerts and made alert processing over 4x faster for a large customer.",
      "Built the first version of the Metrics page for exploring and charting metrics.",
      "Led a redesign of Control Plane APIs in Go, with a backwards-compatible migration plan and matching React frontend updates.",
      "Migrated the marketing and docs sites to Astro, cutting the marketing site's build time from 8 to 2 minutes.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Go",
      "Python",
      "PostgreSQL",
      "AWS",
      "Kubernetes",
      "Terraform",
      "Astro",
      "Stripe",
      "Tailwind CSS",
      "Starlight",
    ],
  },
  {
    slug: "uixperts-labs",
    title: "Frontend Web Developer",
    company: "Uixperts Labs",
    companyUrl: "https://www.uixpertslabs.com/",
    period: "Jul 2024 - Dec 2024",
    summary:
      "Built most of the frontend for an employee management platform, with full English and Arabic support.",
    responsibilities: [
      "Built most of the frontend for an employee management platform in React and TypeScript.",
      "Added full English and Arabic support with right-to-left layouts.",
      "Set up frontend state management with Jotai, and data grids with sorting, filtering and pagination using TanStack Table.",
      "Built a reusable UI component library with Shadcn UI and Tailwind CSS.",
      "Reviewed pull requests and helped set coding standards and review guidelines.",
      "Created and managed Jira tickets, assigned tasks and tracked sprint progress.",
    ],
    technologies: [
      "React",
      "React Router",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Jotai",
      "TanStack Table",
      "TanStack Query",
      "i18next",
    ],
  },
  {
    slug: "vuclip",
    title: "Web Developer Intern",
    company: "Vuclip",
    companyUrl: "https://www.linkedin.com/company/viuott/",
    period: "Oct 2023 - Mar 2024",
    summary:
      "Improved web performance for a video streaming site and developed Progressive Web Apps.",
    responsibilities: [
      "Improved the Lighthouse score of a video streaming site from 55 to 75 by removing unused code and third-party scripts.",
      "Developed Progressive Web Apps (PWAs) for mobile users with Next.js and TypeScript.",
      "Explored and applied video streaming concepts, including adaptive bitrate streaming and content delivery networks.",
    ],
    technologies: ["Next.js", "TypeScript", "Redux", "Jest"],
  },
];

export const getAllExperiences = (): Experience[] => experiences;

export const getExperienceBySlug = (slug: string): Experience | undefined =>
  experiences.find((exp) => exp.slug === slug);
