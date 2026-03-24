import type { ElementType } from "react";
import {
  Code2,
  Globe,
  Server,
  Database,
  GitBranch,
  Rocket,
  Palette,
  Layers,
  Shield,
  Zap,
} from "lucide-react";

export type NodeStatus = "completed" | "in-progress" | "locked" | "available";

export interface RoadmapNode {
  id: string;
  title: string;
  description: string;
  icon: ElementType;
  status: NodeStatus;
  technologies: string[];
  color: string;
  estimatedHours: number;
}

export interface RoadmapSection {
  title: string;
  nodes: RoadmapNode[];
}

export const ROADMAP_STORAGE_KEY = "sf_roadmap_status";

export const roadmapSections: RoadmapSection[] = [
  {
    title: "Fondamenti",
    nodes: [
      { id: "1", title: "HTML5", description: "Struttura semantica del web", icon: Code2, status: "completed", technologies: ["HTML5", "Accessibilita", "SEO base"], color: "#E34F26", estimatedHours: 20 },
      { id: "2", title: "CSS3", description: "Stili, layout e responsive design", icon: Palette, status: "completed", technologies: ["Flexbox", "Grid", "Animazioni", "Media Queries"], color: "#1572B6", estimatedHours: 30 },
      { id: "3", title: "JavaScript", description: "Logica, DOM, ES6+", icon: Zap, status: "in-progress", technologies: ["ES6+", "DOM", "Async/Await", "Fetch API"], color: "#F7DF1E", estimatedHours: 60 },
    ],
  },
  {
    title: "Frontend Avanzato",
    nodes: [
      { id: "4", title: "React", description: "Componenti, hooks, state management", icon: Layers, status: "available", technologies: ["JSX", "Hooks", "Context", "Router"], color: "#61DAFB", estimatedHours: 50 },
      { id: "5", title: "TypeScript", description: "JavaScript tipizzato", icon: Code2, status: "locked", technologies: ["Types", "Interfaces", "Generics"], color: "#3178C6", estimatedHours: 25 },
      { id: "6", title: "Next.js", description: "Framework React fullstack", icon: Globe, status: "locked", technologies: ["SSR", "App Router", "API Routes"], color: "#000000", estimatedHours: 40 },
    ],
  },
  {
    title: "Backend",
    nodes: [
      { id: "7", title: "Node.js", description: "Runtime JavaScript server-side", icon: Server, status: "locked", technologies: ["Express", "REST API", "Middleware"], color: "#339933", estimatedHours: 40 },
      { id: "8", title: "Database", description: "SQL, NoSQL, ORM", icon: Database, status: "locked", technologies: ["PostgreSQL", "MongoDB", "Prisma"], color: "#4169E1", estimatedHours: 35 },
      { id: "9", title: "Autenticazione", description: "Auth, sessioni, JWT", icon: Shield, status: "locked", technologies: ["NextAuth", "JWT", "OAuth"], color: "#22C55E", estimatedHours: 20 },
    ],
  },
  {
    title: "Full Stack & Deploy",
    nodes: [
      { id: "10", title: "Git & GitHub", description: "Version control e collaborazione", icon: GitBranch, status: "locked", technologies: ["Git", "GitHub", "CI/CD"], color: "#F05032", estimatedHours: 15 },
      { id: "11", title: "Testing", description: "Unit, integration, E2E", icon: Shield, status: "locked", technologies: ["Jest", "Cypress", "Testing Library"], color: "#C21325", estimatedHours: 25 },
      { id: "12", title: "Deploy", description: "Hosting, CI/CD, monitoring", icon: Rocket, status: "locked", technologies: ["Vercel", "Docker", "AWS"], color: "#FF6B00", estimatedHours: 20 },
    ],
  },
];

export function mergeRoadmapStatuses(statusMap: Record<string, NodeStatus> = {}) {
  return roadmapSections.map((section) => ({
    ...section,
    nodes: section.nodes.map((node) => ({
      ...node,
      status: statusMap[node.id] ?? node.status,
    })),
  }));
}

export function countRoadmapStatuses(sections: RoadmapSection[]) {
  const flatNodes = sections.flatMap((section) => section.nodes);

  return {
    total: flatNodes.length,
    completed: flatNodes.filter((node) => node.status === "completed").length,
    inProgress: flatNodes.filter((node) => node.status === "in-progress").length,
    available: flatNodes.filter((node) => node.status === "available").length,
  };
}
