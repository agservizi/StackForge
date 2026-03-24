import { MOCK_COURSES } from "@/lib/constants";

type CourseLike = Pick<(typeof MOCK_COURSES)[number], "category" | "technology">;

const courseVisuals: Record<string, string> = {
  html: "/blog/nextjs-app-router-cover.svg",
  css: "/blog/tailwind-patterns-cover.svg",
  javascript: "/blog/typescript-2026-cover.svg",
  typescript: "/blog/typescript-2026-cover.svg",
  react: "/blog/react-server-components-cover.svg",
  nextjs: "/blog/nextjs-app-router-cover.svg",
  database: "/blog/postgresql-performance-cover.svg",
  api: "/blog/devops-frontend-cover.svg",
  git: "/blog/devops-frontend-cover.svg",
  devops: "/blog/devops-frontend-cover.svg",
  sicurezza: "/blog/postgresql-performance-cover.svg",
  fondamentali: "/blog/nextjs-app-router-cover.svg",
  php: "/blog/devops-frontend-cover.svg",
  nodejs: "/blog/devops-frontend-cover.svg",
  expressjs: "/blog/devops-frontend-cover.svg",
  tailwindcss: "/blog/tailwind-patterns-cover.svg",
};

const technologyFallbacks: Record<string, string> = {
  HTML: "/blog/nextjs-app-router-cover.svg",
  CSS: "/blog/tailwind-patterns-cover.svg",
  JavaScript: "/blog/typescript-2026-cover.svg",
  TypeScript: "/blog/typescript-2026-cover.svg",
  React: "/blog/react-server-components-cover.svg",
  "Next.js": "/blog/nextjs-app-router-cover.svg",
  PostgreSQL: "/blog/postgresql-performance-cover.svg",
  Prisma: "/blog/postgresql-performance-cover.svg",
  Git: "/blog/devops-frontend-cover.svg",
  Docker: "/blog/devops-frontend-cover.svg",
  "Tailwind CSS": "/blog/tailwind-patterns-cover.svg",
  "Node.js": "/blog/devops-frontend-cover.svg",
};

export function getCourseVisual(course: CourseLike) {
  return (
    courseVisuals[course.category] ??
    technologyFallbacks[course.technology] ??
    "/blog/nextjs-app-router-cover.svg"
  );
}
