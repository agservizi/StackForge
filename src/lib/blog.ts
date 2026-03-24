import type { ComponentType } from "react";
import TypeScript2026, { metadata as typeScript2026Meta } from "@/content/blog/guida-typescript-2026.mdx";
import ReactServerComponents, { metadata as reactServerComponentsMeta } from "@/content/blog/react-server-components.mdx";
import NextAppRouter, { metadata as nextAppRouterMeta } from "@/content/blog/nextjs-app-router.mdx";
import DevopsFrontend, { metadata as devopsFrontendMeta } from "@/content/blog/devops-per-frontend.mdx";
import PostgreSQLOpt, { metadata as postgreSQLOptMeta } from "@/content/blog/postgresql-ottimizzazione.mdx";
import TailwindTricks, { metadata as tailwindTricksMeta } from "@/content/blog/tailwind-css-tricks.mdx";
import ReactHooksPatterns, { metadata as reactHooksPatternsMeta } from "@/content/blog/react-hooks-patterns.mdx";
import NextAuthProduction, { metadata as nextAuthProductionMeta } from "@/content/blog/nextjs-autenticazione-produzione.mdx";
import PrismaFullstackPatterns, { metadata as prismaFullstackPatternsMeta } from "@/content/blog/prisma-fullstack-patterns.mdx";
import DockerComposeLocalDev, { metadata as dockerComposeLocalDevMeta } from "@/content/blog/docker-compose-sviluppo-locale.mdx";
import GithubActionsNextjs, { metadata as githubActionsNextjsMeta } from "@/content/blog/github-actions-nextjs.mdx";
import TestingReactInterfaces, { metadata as testingReactInterfacesMeta } from "@/content/blog/testing-react-interfacce.mdx";
import TailwindDesignSystemTeam, { metadata as tailwindDesignSystemTeamMeta } from "@/content/blog/tailwind-design-system-team.mdx";
import HtmlSemanticsAccessibility, { metadata as htmlSemanticsAccessibilityMeta } from "@/content/blog/html-semantica-accessibilita.mdx";
import HtmlFormPatterns, { metadata as htmlFormPatternsMeta } from "@/content/blog/html-form-patterns.mdx";
import CssModernLayouts, { metadata as cssModernLayoutsMeta } from "@/content/blog/css-layout-moderni.mdx";
import CssScalableArchitecture, { metadata as cssScalableArchitectureMeta } from "@/content/blog/css-architettura-scalabile.mdx";
import JavascriptAsyncMentalModel, { metadata as javascriptAsyncMentalModelMeta } from "@/content/blog/javascript-asincrono-mental-model.mdx";
import JavascriptDomResponsible, { metadata as javascriptDomResponsibleMeta } from "@/content/blog/javascript-dom-responsabile.mdx";
import JavascriptModulesTooling, { metadata as javascriptModulesToolingMeta } from "@/content/blog/javascript-moduli-tooling.mdx";
import RestApiDesignPractical, { metadata as restApiDesignPracticalMeta } from "@/content/blog/rest-api-design-pratico.mdx";
import GraphqlWhenItMakesSense, { metadata as graphqlWhenItMakesSenseMeta } from "@/content/blog/graphql-quando-conviene.mdx";
import GitPragmaticBranching, { metadata as gitPragmaticBranchingMeta } from "@/content/blog/git-branching-pragmatico.mdx";
import GitRebaseWithoutFear, { metadata as gitRebaseWithoutFearMeta } from "@/content/blog/git-rebase-senza-paura.mdx";
import SecurityHeadersCors, { metadata as securityHeadersCorsMeta } from "@/content/blog/security-headers-cors.mdx";
import OwaspFrontendBackend, { metadata as owaspFrontendBackendMeta } from "@/content/blog/owasp-per-frontend-backend.mdx";
import { MOCK_COURSES } from "@/lib/constants";
import { getCourseVisual } from "@/lib/course-visuals";

type BlogMeta = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  eyebrow: string;
  tags: string[];
  coverImage: string;
  relatedCourses: string[];
  readTime: string;
  publishedAt: string;
  featured: boolean;
};

type BlogPost = BlogMeta & {
  Content: ComponentType;
};

type RelatedCourse = Pick<
  (typeof MOCK_COURSES)[number],
  "id" | "title" | "slug" | "description" | "technology" | "modules" | "lessons" | "duration" | "level"
>;
type RelatedCourseWithVisual = RelatedCourse & { visual: string };

export type { BlogMeta, BlogPost, RelatedCourse, RelatedCourseWithVisual };

const categoryThemes: Record<
  BlogMeta["category"],
  {
    badge: string;
    panel: string;
    glow: string;
  }
> = {
  TypeScript: {
    badge: "border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-300",
    panel: "from-blue-500/20 via-cyan-500/10 to-slate-950/5",
    glow: "bg-blue-500/20",
  },
  React: {
    badge: "border-cyan-500/20 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
    panel: "from-cyan-500/20 via-sky-500/10 to-slate-950/5",
    glow: "bg-cyan-500/20",
  },
  "Next.js": {
    badge: "border-slate-500/20 bg-slate-500/10 text-slate-700 dark:text-slate-200",
    panel: "from-slate-500/20 via-slate-400/10 to-slate-950/5",
    glow: "bg-slate-500/20",
  },
  DevOps: {
    badge: "border-orange-500/20 bg-orange-500/10 text-orange-700 dark:text-orange-300",
    panel: "from-orange-500/20 via-amber-500/10 to-slate-950/5",
    glow: "bg-orange-500/20",
  },
  Database: {
    badge: "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    panel: "from-emerald-500/20 via-teal-500/10 to-slate-950/5",
    glow: "bg-emerald-500/20",
  },
  CSS: {
    badge: "border-fuchsia-500/20 bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300",
    panel: "from-fuchsia-500/20 via-violet-500/10 to-slate-950/5",
    glow: "bg-fuchsia-500/20",
  },
  HTML: {
    badge: "border-orange-500/20 bg-orange-500/10 text-orange-700 dark:text-orange-300",
    panel: "from-orange-500/20 via-amber-500/10 to-slate-950/5",
    glow: "bg-orange-500/20",
  },
  JavaScript: {
    badge: "border-yellow-500/25 bg-yellow-500/10 text-yellow-700 dark:text-yellow-300",
    panel: "from-yellow-500/20 via-amber-500/10 to-slate-950/5",
    glow: "bg-yellow-500/20",
  },
  API: {
    badge: "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-300",
    panel: "from-rose-500/20 via-pink-500/10 to-slate-950/5",
    glow: "bg-rose-500/20",
  },
  Git: {
    badge: "border-red-500/20 bg-red-500/10 text-red-700 dark:text-red-300",
    panel: "from-red-500/20 via-orange-500/10 to-slate-950/5",
    glow: "bg-red-500/20",
  },
  Sicurezza: {
    badge: "border-lime-500/20 bg-lime-500/10 text-lime-700 dark:text-lime-300",
    panel: "from-lime-500/20 via-emerald-500/10 to-slate-950/5",
    glow: "bg-lime-500/20",
  },
};

const posts: BlogPost[] = [
  { ...typeScript2026Meta, Content: TypeScript2026 },
  { ...reactServerComponentsMeta, Content: ReactServerComponents },
  { ...nextAppRouterMeta, Content: NextAppRouter },
  { ...devopsFrontendMeta, Content: DevopsFrontend },
  { ...postgreSQLOptMeta, Content: PostgreSQLOpt },
  { ...tailwindTricksMeta, Content: TailwindTricks },
  { ...reactHooksPatternsMeta, Content: ReactHooksPatterns },
  { ...nextAuthProductionMeta, Content: NextAuthProduction },
  { ...prismaFullstackPatternsMeta, Content: PrismaFullstackPatterns },
  { ...dockerComposeLocalDevMeta, Content: DockerComposeLocalDev },
  { ...githubActionsNextjsMeta, Content: GithubActionsNextjs },
  { ...testingReactInterfacesMeta, Content: TestingReactInterfaces },
  { ...tailwindDesignSystemTeamMeta, Content: TailwindDesignSystemTeam },
  { ...htmlSemanticsAccessibilityMeta, Content: HtmlSemanticsAccessibility },
  { ...htmlFormPatternsMeta, Content: HtmlFormPatterns },
  { ...cssModernLayoutsMeta, Content: CssModernLayouts },
  { ...cssScalableArchitectureMeta, Content: CssScalableArchitecture },
  { ...javascriptAsyncMentalModelMeta, Content: JavascriptAsyncMentalModel },
  { ...javascriptDomResponsibleMeta, Content: JavascriptDomResponsible },
  { ...javascriptModulesToolingMeta, Content: JavascriptModulesTooling },
  { ...restApiDesignPracticalMeta, Content: RestApiDesignPractical },
  { ...graphqlWhenItMakesSenseMeta, Content: GraphqlWhenItMakesSense },
  { ...gitPragmaticBranchingMeta, Content: GitPragmaticBranching },
  { ...gitRebaseWithoutFearMeta, Content: GitRebaseWithoutFear },
  { ...securityHeadersCorsMeta, Content: SecurityHeadersCors },
  { ...owaspFrontendBackendMeta, Content: OwaspFrontendBackend },
].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));

const postMetas: BlogMeta[] = posts.map((post) => ({
  slug: post.slug,
  title: post.title,
  excerpt: post.excerpt,
  category: post.category,
  eyebrow: post.eyebrow,
  tags: post.tags,
  coverImage: post.coverImage,
  relatedCourses: post.relatedCourses,
  readTime: post.readTime,
  publishedAt: post.publishedAt,
  featured: post.featured,
}));

export function getAllPosts() {
  return posts;
}

export function getFeaturedPosts() {
  return posts.filter((post) => post.featured);
}

export function getLatestPosts() {
  return posts.filter((post) => !post.featured);
}

export function getAllPostMetas() {
  return postMetas;
}

export function getFeaturedPostMetas() {
  return postMetas.filter((post) => post.featured);
}

export function getLatestPostMetas() {
  return postMetas.filter((post) => !post.featured);
}

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug) ?? null;
}

export function getRelatedPosts(post: BlogPost, limit = 3) {
  const sameCategory = posts.filter(
    (candidate) => candidate.slug !== post.slug && candidate.category === post.category,
  );

  const sameTag = posts.filter(
    (candidate) =>
      candidate.slug !== post.slug &&
      candidate.category !== post.category &&
      candidate.tags.some((tag) => post.tags.includes(tag)),
  );

  return [...sameCategory, ...sameTag]
    .filter((candidate, index, array) => array.findIndex((item) => item.slug === candidate.slug) === index)
    .slice(0, limit);
}

export function getRelatedCourses(post: BlogPost): RelatedCourseWithVisual[] {
  return post.relatedCourses
    .map((slug) => MOCK_COURSES.find((course) => course.slug === slug))
    .filter((course): course is (typeof MOCK_COURSES)[number] => Boolean(course))
    .map((course) => ({
      id: course.id,
      title: course.title,
      slug: course.slug,
      description: course.description,
      technology: course.technology,
      modules: course.modules,
      lessons: course.lessons,
      duration: course.duration,
      level: course.level,
      visual: getCourseVisual(course),
    }));
}

export function getCategoryTheme(category: BlogMeta["category"]) {
  return categoryThemes[category];
}

export function getAllCategories() {
  return [...new Set(postMetas.map((post) => post.category))];
}

export function getAllTags() {
  return [...new Set(postMetas.flatMap((post) => post.tags))].sort((a, b) => a.localeCompare(b));
}

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}
