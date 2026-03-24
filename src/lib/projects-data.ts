// ─── Projects Data ─── 32 progetti guidati step-by-step ───

export interface Project {
  id: string;
  title: string;
  slug: string;
  difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  stack: string[];
  duration: number; // minuti
  description: string;
  category?: string;
}

export const MOCK_PROJECTS: Project[] = [
  // ──── BEGINNER (8) ────
  { id: "p1", title: "Landing Page Moderna", slug: "landing-page-moderna", difficulty: "BEGINNER", stack: ["HTML", "CSS", "JavaScript"], duration: 120, description: "Crea una landing page responsive con animazioni CSS e layout moderno. Impara le basi del design web.", category: "html" },
  { id: "p2", title: "Portfolio Personale", slug: "portfolio-personale", difficulty: "BEGINNER", stack: ["HTML", "CSS", "JavaScript"], duration: 180, description: "Progetta e sviluppa il tuo portfolio da sviluppatore web con sezioni interattive e contact form.", category: "html" },
  { id: "p3", title: "Quiz App Interattiva", slug: "quiz-app", difficulty: "BEGINNER", stack: ["HTML", "CSS", "JavaScript"], duration: 150, description: "Una quiz app con timer, punteggio, domande randomiche e schermata risultati con animazioni.", category: "javascript" },
  { id: "p4", title: "Calcolatrice Scientifica", slug: "calcolatrice-scientifica", difficulty: "BEGINNER", stack: ["HTML", "CSS", "JavaScript"], duration: 120, description: "Calcolatrice con operazioni base e avanzate, cronologia calcoli e tema scuro/chiaro.", category: "javascript" },
  { id: "p5", title: "Weather App", slug: "weather-app", difficulty: "BEGINNER", stack: ["HTML", "CSS", "JavaScript"], duration: 150, description: "App meteo che usa OpenWeather API: geolocalizzazione, previsioni 5 giorni e animazioni clima.", category: "javascript" },
  { id: "p6", title: "Recipe Finder", slug: "recipe-finder", difficulty: "BEGINNER", stack: ["HTML", "CSS", "JavaScript"], duration: 120, description: "Cerca ricette da un'API pubblica, filtra per ingredienti e salva le preferite in localStorage.", category: "javascript" },
  { id: "p7", title: "CSS Art Gallery", slug: "css-art-gallery", difficulty: "BEGINNER", stack: ["HTML", "CSS"], duration: 90, description: "Una galleria responsive con grid layout, lightbox CSS-only e transizioni hover elaborate.", category: "css" },
  { id: "p8", title: "Form Multi-step", slug: "form-multi-step", difficulty: "BEGINNER", stack: ["HTML", "CSS", "JavaScript"], duration: 120, description: "Form di registrazione multi-step con progress bar, validazione real-time e animazioni tra step.", category: "html" },

  // ──── INTERMEDIATE (14) ────
  { id: "p9", title: "Blog con CMS", slug: "blog-cms", difficulty: "INTERMEDIATE", stack: ["Next.js", "MDX", "Tailwind CSS"], duration: 360, description: "Un blog completo con sistema di gestione contenuti, markdown rendering e SEO ottimizzato.", category: "nextjs" },
  { id: "p10", title: "Dashboard Admin", slug: "dashboard-admin", difficulty: "INTERMEDIATE", stack: ["React", "Tailwind CSS", "Recharts"], duration: 300, description: "Dashboard amministrativa con grafici interattivi, tabelle con sorting/filtering e dark mode.", category: "react" },
  { id: "p11", title: "Task Manager", slug: "task-manager", difficulty: "INTERMEDIATE", stack: ["React", "Node.js", "MongoDB"], duration: 240, description: "App per gestire task con drag & drop, autenticazione, label colorate e notifiche.", category: "react" },
  { id: "p12", title: "REST API Completa", slug: "rest-api", difficulty: "INTERMEDIATE", stack: ["Node.js", "Express", "PostgreSQL"], duration: 300, description: "API RESTful con autenticazione JWT, CRUD, validazione, rate limiting e documentazione Swagger.", category: "expressjs" },
  { id: "p13", title: "Social Media Feed", slug: "social-feed", difficulty: "INTERMEDIATE", stack: ["React", "Node.js", "PostgreSQL"], duration: 360, description: "Feed social con post, like, commenti, profili utente e infinite scroll.", category: "react" },
  { id: "p14", title: "E-commerce Frontend", slug: "ecommerce-frontend", difficulty: "INTERMEDIATE", stack: ["React", "Tailwind CSS", "Zustand"], duration: 300, description: "Frontend e-commerce: catalogo prodotti, carrello, filtri, wishlist e checkout multi-step.", category: "react" },
  { id: "p15", title: "URL Shortener", slug: "url-shortener", difficulty: "INTERMEDIATE", stack: ["Node.js", "Express", "MongoDB"], duration: 180, description: "Servizio per accorciare URL con analytics: click, referrer, geolocalizzazione e QR code.", category: "nodejs" },
  { id: "p16", title: "Markdown Editor Live", slug: "markdown-editor", difficulty: "INTERMEDIATE", stack: ["React", "TypeScript", "Tailwind CSS"], duration: 240, description: "Editor markdown con preview live, syntax highlighting, export PDF e salvataggio automatico.", category: "react" },
  { id: "p17", title: "Laravel CRUD App", slug: "laravel-crud", difficulty: "INTERMEDIATE", stack: ["PHP", "Laravel", "MySQL"], duration: 300, description: "App CRUD completa con Laravel: Eloquent, Blade templates, autenticazione e upload file.", category: "php" },
  { id: "p18", title: "Vue.js Todo App", slug: "vue-todo-app", difficulty: "INTERMEDIATE", stack: ["Vue.js", "Pinia", "Tailwind CSS"], duration: 180, description: "Todo app con Vue 3 Composition API, Pinia store, filtri, drag sort e persistenza.", category: "frontend-frameworks" },
  { id: "p19", title: "GraphQL API Server", slug: "graphql-api", difficulty: "INTERMEDIATE", stack: ["Node.js", "GraphQL", "Prisma"], duration: 300, description: "Server GraphQL con Apollo: schema, resolvers, mutations, subscriptions e autenticazione.", category: "api" },
  { id: "p20", title: "Component Library", slug: "component-library", difficulty: "INTERMEDIATE", stack: ["React", "TypeScript", "Storybook"], duration: 360, description: "Libreria di componenti riutilizzabili con Storybook, test automatici e documentazione.", category: "react" },
  { id: "p21", title: "Notification System", slug: "notification-system", difficulty: "INTERMEDIATE", stack: ["Node.js", "Redis", "WebSocket"], duration: 240, description: "Sistema di notifiche real-time con code, priorità, WebSocket e fallback polling.", category: "nodejs" },
  { id: "p22", title: "Image Gallery con Upload", slug: "image-gallery", difficulty: "INTERMEDIATE", stack: ["Next.js", "Prisma", "Cloudinary"], duration: 300, description: "Galleria immagini con upload drag & drop, ottimizzazione automatica, tag e ricerca.", category: "nextjs" },

  // ──── ADVANCED (10) ────
  { id: "p23", title: "E-commerce Full Stack", slug: "ecommerce-fullstack", difficulty: "ADVANCED", stack: ["Next.js", "Prisma", "PostgreSQL", "Stripe"], duration: 600, description: "E-commerce completo: carrello, pagamenti Stripe, area utente, ordini e pannello admin.", category: "nextjs" },
  { id: "p24", title: "Chat App Real-time", slug: "chat-app", difficulty: "ADVANCED", stack: ["Next.js", "Socket.io", "Prisma"], duration: 480, description: "Applicazione di chat in tempo reale con rooms, messaggi privati, typing indicator e notifiche.", category: "nextjs" },
  { id: "p25", title: "Project Management Tool", slug: "project-management", difficulty: "ADVANCED", stack: ["React", "Node.js", "PostgreSQL", "Redis"], duration: 600, description: "Tool di project management tipo Trello: board, liste, card, assegnazioni e attività real-time.", category: "react" },
  { id: "p26", title: "Video Streaming Platform", slug: "video-streaming", difficulty: "ADVANCED", stack: ["Next.js", "FFmpeg", "AWS S3", "PostgreSQL"], duration: 720, description: "Piattaforma video con upload, transcoding, streaming adattivo, commenti e playlist.", category: "nextjs" },
  { id: "p27", title: "CI/CD Pipeline Builder", slug: "cicd-pipeline", difficulty: "ADVANCED", stack: ["Node.js", "Docker", "GitHub Actions"], duration: 480, description: "Configura pipeline CI/CD completa: test automatici, build, deploy preview e production.", category: "devops" },
  { id: "p28", title: "Monorepo con Turborepo", slug: "monorepo-turborepo", difficulty: "ADVANCED", stack: ["TypeScript", "Turborepo", "React", "Node.js"], duration: 480, description: "Workspace monorepo con app frontend, backend, libreria condivisa e pipeline ottimizzata.", category: "devops" },
  { id: "p29", title: "OAuth Provider Custom", slug: "oauth-provider", difficulty: "ADVANCED", stack: ["Node.js", "Express", "PostgreSQL"], duration: 420, description: "Implementa un OAuth 2.0 provider completo: authorization code flow, PKCE, refresh tokens.", category: "sicurezza" },
  { id: "p30", title: "CMS Headless", slug: "headless-cms", difficulty: "ADVANCED", stack: ["Next.js", "Prisma", "PostgreSQL", "GraphQL"], duration: 600, description: "CMS headless con editor WYSIWYG, API GraphQL, media library, versioning e webhooks.", category: "cms" },
  { id: "p31", title: "Real-time Analytics Dashboard", slug: "analytics-dashboard", difficulty: "ADVANCED", stack: ["Next.js", "ClickHouse", "Redis", "WebSocket"], duration: 540, description: "Dashboard analytics real-time: tracking eventi, grafici live, funnel e cohort analysis.", category: "performance" },
  { id: "p32", title: "AI Chatbot Integration", slug: "ai-chatbot", difficulty: "ADVANCED", stack: ["Next.js", "OpenAI", "Prisma", "Vercel AI SDK"], duration: 420, description: "Chatbot AI con streaming response, conversation history, RAG e pannello di configurazione.", category: "progetti" },
];
