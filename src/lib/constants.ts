import {
  Code2, Globe, Database, Server, GitBranch, Shield, Zap, Layers,
  Palette, FileCode, Terminal, Box, Cpu, Cloud, Lock, TestTube,
  Rocket, Wrench, BookOpen, Layout, Blocks,
} from "lucide-react";

export { MOCK_COURSES, COURSE_CATEGORIES } from "./courses-data";

export const SITE_NAME = "StackForge";
export const SITE_DESCRIPTION = "La piattaforma professionale per diventare Full Stack Web Developer. Impara HTML, CSS, JavaScript, PHP, Node.js e le tecnologie più richieste dal mercato.";
export const SITE_URL = "https://stackforge.dev";

export const LEVELS = {
  BEGINNER: { label: "Base", color: "text-success", bg: "bg-success/10" },
  INTERMEDIATE: { label: "Intermedio", color: "text-warning", bg: "bg-warning/10" },
  ADVANCED: { label: "Avanzato", color: "text-destructive", bg: "bg-destructive/10" },
} as const;

export const TECH_TYPES = {
  LANGUAGE: { label: "Linguaggio", icon: Code2 },
  FRONTEND_FRAMEWORK: { label: "Framework Frontend", icon: Layout },
  BACKEND_FRAMEWORK: { label: "Framework Backend", icon: Server },
  LIBRARY: { label: "Libreria", icon: Blocks },
  DATABASE: { label: "Database", icon: Database },
  TOOL: { label: "Strumento", icon: Wrench },
  OTHER: { label: "Altro", icon: Box },
} as const;

export const TECHNOLOGIES = [
  { name: "HTML", slug: "html", icon: "html5", color: "#E34F26", type: "LANGUAGE" as const, description: "Il linguaggio di markup fondamentale del web" },
  { name: "CSS", slug: "css", icon: "css3", color: "#1572B6", type: "LANGUAGE" as const, description: "Stili e design per il web moderno" },
  { name: "JavaScript", slug: "javascript", icon: "javascript", color: "#F7DF1E", type: "LANGUAGE" as const, description: "Il linguaggio di programmazione del web" },
  { name: "TypeScript", slug: "typescript", icon: "typescript", color: "#3178C6", type: "LANGUAGE" as const, description: "JavaScript tipizzato per applicazioni scalabili" },
  { name: "PHP", slug: "php", icon: "php", color: "#777BB4", type: "LANGUAGE" as const, description: "Linguaggio server-side per il web" },
  { name: "Node.js", slug: "nodejs", icon: "nodejs", color: "#339933", type: "LANGUAGE" as const, description: "JavaScript runtime per il backend" },
  { name: "React", slug: "react", icon: "react", color: "#61DAFB", type: "FRONTEND_FRAMEWORK" as const, description: "Libreria UI per interfacce moderne" },
  { name: "Next.js", slug: "nextjs", icon: "nextjs", color: "#000000", type: "FRONTEND_FRAMEWORK" as const, description: "Framework React per produzione" },
  { name: "Vue.js", slug: "vuejs", icon: "vuejs", color: "#4FC08D", type: "FRONTEND_FRAMEWORK" as const, description: "Framework progressivo per UI" },
  { name: "Angular", slug: "angular", icon: "angular", color: "#DD0031", type: "FRONTEND_FRAMEWORK" as const, description: "Piattaforma per applicazioni enterprise" },
  { name: "Svelte", slug: "svelte", icon: "svelte", color: "#FF3E00", type: "FRONTEND_FRAMEWORK" as const, description: "Compilatore per UI reactive" },
  { name: "Express", slug: "express", icon: "express", color: "#000000", type: "BACKEND_FRAMEWORK" as const, description: "Framework minimalista per Node.js" },
  { name: "NestJS", slug: "nestjs", icon: "nestjs", color: "#E0234E", type: "BACKEND_FRAMEWORK" as const, description: "Framework Node.js enterprise-ready" },
  { name: "Laravel", slug: "laravel", icon: "laravel", color: "#FF2D20", type: "BACKEND_FRAMEWORK" as const, description: "Framework PHP elegante" },
  { name: "Tailwind CSS", slug: "tailwindcss", icon: "tailwindcss", color: "#06B6D4", type: "LIBRARY" as const, description: "Framework CSS utility-first" },
  { name: "Bootstrap", slug: "bootstrap", icon: "bootstrap", color: "#7952B3", type: "LIBRARY" as const, description: "Framework CSS più popolare" },
  { name: "Prisma", slug: "prisma", icon: "prisma", color: "#2D3748", type: "LIBRARY" as const, description: "ORM moderno per TypeScript" },
  { name: "PostgreSQL", slug: "postgresql", icon: "postgresql", color: "#4169E1", type: "DATABASE" as const, description: "Database relazionale avanzato" },
  { name: "MongoDB", slug: "mongodb", icon: "mongodb", color: "#47A248", type: "DATABASE" as const, description: "Database NoSQL documentale" },
  { name: "MySQL", slug: "mysql", icon: "mysql", color: "#4479A1", type: "DATABASE" as const, description: "Database relazionale più diffuso" },
  { name: "Git", slug: "git", icon: "git", color: "#F05032", type: "TOOL" as const, description: "Version control system" },
  { name: "Docker", slug: "docker", icon: "docker", color: "#2496ED", type: "TOOL" as const, description: "Containerizzazione per applicazioni" },
] as const;

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: Layout },
  { label: "Corsi", href: "/courses", icon: BookOpen },
  { label: "Roadmap", href: "/roadmap", icon: GitBranch },
  { label: "Tecnologie", href: "/technologies", icon: Cpu },
  { label: "Esercizi", href: "/exercises", icon: Terminal },
  { label: "Progetti", href: "/projects", icon: Rocket },
  { label: "Quiz", href: "/quiz", icon: TestTube },
] as const;

export const ADMIN_NAV_ITEMS = [
  { label: "Overview", href: "/admin", icon: Layout },
  { label: "Corsi", href: "/admin/courses", icon: BookOpen },
  { label: "Utenti", href: "/admin/users", icon: Globe },
  { label: "Quiz", href: "/admin/quiz", icon: TestTube },
  { label: "Statistiche", href: "/admin/stats", icon: Zap },
] as const;

export const FEATURES = [
  { title: "Percorsi Guidati", description: "Roadmap interattive per ogni livello di competenza", icon: GitBranch },
  { title: "Esercizi Pratici", description: "Sfide hands-on per consolidare ogni concetto", icon: Terminal },
  { title: "Progetti Reali", description: "Costruisci portfolio-ready projects da zero", icon: Rocket },
  { title: "Quiz Interattivi", description: "Verifica le tue conoscenze con feedback immediato", icon: TestTube },
  { title: "Progressi Tracciati", description: "Monitora il tuo percorso con statistiche dettagliate", icon: Zap },
  { title: "Contenuti Premium", description: "Materiale curato da professionisti del settore", icon: Shield },
  { title: "Multi-tecnologia", description: "Da HTML a React, da PHP a Node.js, tutto in un posto", icon: Layers },
  { title: "Community", description: "Impara insieme ad altri sviluppatori appassionati", icon: Globe },
] as const;



export { MOCK_PROJECTS } from "./projects-data";

export const MOCK_STATS = {
  totalCourses: 144,
  totalLessons: 5200,
  totalExercises: 66,
  totalProjects: 32,
  totalQuizzes: 22,
  totalStudents: 12850,
  completionRate: 78,
};

export const TESTIMONIALS = [
  { name: "Marco R.", role: "Junior Developer", text: "StackForge mi ha dato la struttura che mi mancava. In 6 mesi sono passato da zero a un lavoro come frontend developer.", avatar: "MR", rating: 5 },
  { name: "Sara L.", role: "Full Stack Developer", text: "La roadmap interattiva è fantastica. Sapere esattamente cosa studiare e in che ordine ha fatto la differenza per me.", avatar: "SL", rating: 5 },
  { name: "Andrea P.", role: "Backend Developer", text: "I progetti pratici sono il punto di forza. Nessun'altra piattaforma offre esercizi così realistici e ben strutturati.", avatar: "AP", rating: 5 },
  { name: "Giulia M.", role: "Freelance Developer", text: "Design bellissimo e contenuti di qualità. StackForge è diventato il mio riferimento quotidiano per lo studio.", avatar: "GM", rating: 5 },
];

export const FAQ_ITEMS = [
  { question: "StackForge è gratuito?", answer: "StackForge offre un piano gratuito con accesso ai corsi base. I piani premium sbloccano progetti avanzati, quiz illimitati e contenuti esclusivi." },
  { question: "Sono un principiante assoluto, posso iniziare?", answer: "Assolutamente sì! I nostri percorsi partono dalle basi e ti accompagnano passo dopo passo. La roadmap ti mostra esattamente da dove iniziare." },
  { question: "Che tecnologie posso imparare?", answer: "HTML, CSS, JavaScript, TypeScript, PHP, Node.js, React, Next.js, Vue, Angular, Laravel, Express, NestJS, database e molte altre." },
  { question: "Ottengo un certificato?", answer: "Sì! Ogni corso completato rilascia un certificato digitale verificabile. Puoi condividerlo sul tuo profilo LinkedIn." },
  { question: "Posso studiare da mobile?", answer: "Certo! La piattaforma è completamente responsive e ottimizzata per studiare da qualsiasi dispositivo." },
  { question: "Come funzionano gli esercizi?", answer: "Ogni esercizio ha istruzioni chiare, suggerimenti progressivi e verifica automatica. Puoi risolvere sfide giornaliere per mantenere la streak attiva." },
];
