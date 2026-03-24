// ─── Exercises Data ─── 66 esercizi professionali suddivisi per tecnologia ───

export type ExerciseDifficulty = "Principiante" | "Intermedio" | "Avanzato";

export interface Exercise {
  id: string;
  title: string;
  description: string;
  technology: string;
  difficulty: ExerciseDifficulty;
  points: number;
  estimatedTime: string;
  completedBy: number;
  isCompleted: boolean;
  category?: string;
}

export const EXERCISES: Exercise[] = [
  // ──── HTML (3) ────
  { id: "html-1", title: "Form Accessibile con Validazione", description: "Crea un form di registrazione con label corrette, attributi ARIA, input types semantici e validazione HTML5 nativa.", technology: "HTML", difficulty: "Principiante", points: 15, estimatedTime: "15 min", completedBy: 1850, isCompleted: true, category: "html" },
  { id: "html-2", title: "Pagina Semantica Completa", description: "Struttura una pagina web usando i tag semantici HTML5: header, nav, main, section, article, aside, footer.", technology: "HTML", difficulty: "Principiante", points: 15, estimatedTime: "15 min", completedBy: 2100, isCompleted: true, category: "html" },
  { id: "html-3", title: "Tabella Dati con Accessibilità", description: "Crea una tabella dati complessa con caption, scope, thead/tbody/tfoot e attributi ARIA per screen reader.", technology: "HTML", difficulty: "Intermedio", points: 25, estimatedTime: "20 min", completedBy: 980, isCompleted: false, category: "html" },

  // ──── CSS (5) ────
  { id: "css-1", title: "Selettori CSS Avanzati", description: "Usa selettori CSS per stilizzare elementi specifici senza modificare l'HTML. Usa :nth-child, :not, ::before.", technology: "CSS", difficulty: "Principiante", points: 15, estimatedTime: "15 min", completedBy: 1240, isCompleted: true, category: "css" },
  { id: "css-2", title: "Flexbox Layout Challenge", description: "Ricrea un layout complesso con navbar, sidebar e content area usando solo Flexbox. Nessun posizionamento assoluto.", technology: "CSS", difficulty: "Intermedio", points: 30, estimatedTime: "30 min", completedBy: 756, isCompleted: false, category: "css" },
  { id: "css-3", title: "CSS Grid Dashboard", description: "Crea un layout dashboard responsivo con CSS Grid: sidebar, header, area grafici e footer. Auto-fit per le card.", technology: "CSS", difficulty: "Intermedio", points: 35, estimatedTime: "25 min", completedBy: 620, isCompleted: false, category: "css" },
  { id: "css-4", title: "Animazioni e Transizioni", description: "Implementa un menu hamburger animato, card con hover 3D e loading spinner usando solo CSS.", technology: "CSS", difficulty: "Intermedio", points: 30, estimatedTime: "25 min", completedBy: 510, isCompleted: false, category: "css" },
  { id: "css-5", title: "Responsive senza Media Queries", description: "Costruisci un layout completamente responsivo usando clamp(), min(), max(), container queries e unità relative.", technology: "CSS", difficulty: "Avanzato", points: 45, estimatedTime: "35 min", completedBy: 290, isCompleted: false, category: "css" },

  // ──── JavaScript (6) ────
  { id: "js-1", title: "Array Methods in JavaScript", description: "Utilizza map, filter e reduce per trasformare, filtrare e aggregare un array di oggetti complesso.", technology: "JavaScript", difficulty: "Principiante", points: 20, estimatedTime: "20 min", completedBy: 1680, isCompleted: true, category: "javascript" },
  { id: "js-2", title: "API REST con Fetch", description: "Consuma un'API REST pubblica, gestisci loading, errori e mostra i dati in una tabella ordinabile.", technology: "JavaScript", difficulty: "Intermedio", points: 35, estimatedTime: "25 min", completedBy: 624, isCompleted: false, category: "javascript" },
  { id: "js-3", title: "Closure e Scope Chain", description: "Implementa un sistema di counter privato, un rate limiter e un memoize function usando le closure.", technology: "JavaScript", difficulty: "Intermedio", points: 30, estimatedTime: "20 min", completedBy: 490, isCompleted: false, category: "javascript" },
  { id: "js-4", title: "Promise Patterns Avanzati", description: "Implementa Promise.all, Promise.race e Promise.allSettled da zero. Gestisci timeout e retry automatici.", technology: "JavaScript", difficulty: "Avanzato", points: 50, estimatedTime: "35 min", completedBy: 310, isCompleted: false, category: "javascript" },
  { id: "js-5", title: "Event Delegation e DOM", description: "Costruisci una todo list dinamica con event delegation: aggiungi, modifica, elimina e filtra senza framework.", technology: "JavaScript", difficulty: "Principiante", points: 25, estimatedTime: "20 min", completedBy: 1320, isCompleted: false, category: "javascript" },
  { id: "js-6", title: "Algoritmo di Ricerca Binaria", description: "Implementa la ricerca binaria iterativa e ricorsiva, poi confronta le performance con benchmark.", technology: "JavaScript", difficulty: "Avanzato", points: 50, estimatedTime: "30 min", completedBy: 402, isCompleted: false, category: "javascript" },

  // ──── TypeScript (4) ────
  { id: "ts-1", title: "TypeScript Type Guards", description: "Implementa type guard personalizzati per gestire union types in modo sicuro. Usa is, in, instanceof.", technology: "TypeScript", difficulty: "Intermedio", points: 30, estimatedTime: "20 min", completedBy: 412, isCompleted: false, category: "typescript" },
  { id: "ts-2", title: "Generics Avanzati", description: "Crea utility type riutilizzabili: DeepPartial, DeepReadonly, e un type-safe EventEmitter con generics.", technology: "TypeScript", difficulty: "Avanzato", points: 50, estimatedTime: "35 min", completedBy: 245, isCompleted: false, category: "typescript" },
  { id: "ts-3", title: "Mapped & Conditional Types", description: "Usa mapped types e conditional types per trasformare interfacce: escludi campi, rendi required, e tipo API response.", technology: "TypeScript", difficulty: "Avanzato", points: 55, estimatedTime: "30 min", completedBy: 189, isCompleted: false, category: "typescript" },
  { id: "ts-4", title: "tipi Discriminati e Exhaustive", description: "Modella un sistema di notifiche con discriminated unions e implementa exhaustive checking con never.", technology: "TypeScript", difficulty: "Intermedio", points: 30, estimatedTime: "20 min", completedBy: 380, isCompleted: false, category: "typescript" },

  // ──── PHP (3) ────
  { id: "php-1", title: "CRUD con PHP e PDO", description: "Implementa operazioni CRUD complete con PDO, prepared statements e gestione degli errori.", technology: "PHP", difficulty: "Principiante", points: 20, estimatedTime: "25 min", completedBy: 890, isCompleted: false, category: "php" },
  { id: "php-2", title: "Autenticazione PHP Sicura", description: "Crea un sistema di login/registrazione con password_hash, sessioni sicure e protezione CSRF.", technology: "PHP", difficulty: "Intermedio", points: 40, estimatedTime: "35 min", completedBy: 520, isCompleted: false, category: "php" },
  { id: "php-3", title: "API REST in PHP Nativo", description: "Costruisci un'API RESTful senza framework: routing, middleware, JSON response e autenticazione JWT.", technology: "PHP", difficulty: "Avanzato", points: 55, estimatedTime: "40 min", completedBy: 310, isCompleted: false, category: "php" },

  // ──── Node.js (4) ────
  { id: "node-1", title: "Server HTTP da Zero", description: "Crea un server HTTP con il modulo nativo http di Node.js: routing, static files e middleware pattern.", technology: "Node.js", difficulty: "Principiante", points: 20, estimatedTime: "25 min", completedBy: 920, isCompleted: false, category: "nodejs" },
  { id: "node-2", title: "File System e Streams", description: "Leggi, scrivi e trasforma file usando streams. Implementa un log rotator e un CSV parser.", technology: "Node.js", difficulty: "Intermedio", points: 35, estimatedTime: "30 min", completedBy: 480, isCompleted: false, category: "nodejs" },
  { id: "node-3", title: "Node.js Middleware Pattern", description: "Implementa un sistema di middleware da zero per gestire autenticazione, logging e rate limiting.", technology: "Node.js", difficulty: "Avanzato", points: 60, estimatedTime: "40 min", completedBy: 245, isCompleted: false, category: "nodejs" },
  { id: "node-4", title: "Worker Threads e Performance", description: "Usa Worker Threads per parallelizzare operazioni CPU-intensive. Confronta con il single thread.", technology: "Node.js", difficulty: "Avanzato", points: 55, estimatedTime: "35 min", completedBy: 180, isCompleted: false, category: "nodejs" },

  // ──── React (5) ────
  { id: "react-1", title: "React Custom Hook", description: "Crea un custom hook useLocalStorage che sincronizza lo stato con il localStorage e gestisce SSR.", technology: "React", difficulty: "Intermedio", points: 40, estimatedTime: "25 min", completedBy: 530, isCompleted: false, category: "react" },
  { id: "react-2", title: "Context API Avanzato", description: "Costruisci un theme provider con Context API: dark/light mode, sistema di colori e preferenze persistite.", technology: "React", difficulty: "Intermedio", points: 35, estimatedTime: "25 min", completedBy: 460, isCompleted: false, category: "react" },
  { id: "react-3", title: "Render Optimizations", description: "Ottimizza una lista con 1000 elementi usando memo, useMemo, useCallback e virtualizzazione.", technology: "React", difficulty: "Avanzato", points: 55, estimatedTime: "35 min", completedBy: 280, isCompleted: false, category: "react" },
  { id: "react-4", title: "Form con Validazione Completa", description: "Costruisci un form multi-step con validazione real-time, error handling e submit con feedback visivo.", technology: "React", difficulty: "Intermedio", points: 40, estimatedTime: "30 min", completedBy: 620, isCompleted: false, category: "react" },
  { id: "react-5", title: "Compound Components Pattern", description: "Implementa un Accordion e un Tabs component usando il compound components pattern con React context.", technology: "React", difficulty: "Avanzato", points: 50, estimatedTime: "30 min", completedBy: 210, isCompleted: false, category: "react" },

  // ──── Next.js (4) ────
  { id: "next-1", title: "Next.js Server Actions", description: "Implementa un form completo con validazione server-side usando Server Actions e useFormState.", technology: "Next.js", difficulty: "Intermedio", points: 40, estimatedTime: "30 min", completedBy: 350, isCompleted: false, category: "nextjs" },
  { id: "next-2", title: "Dynamic Routes e Metadata", description: "Crea un blog con [slug] dinamici, generateStaticParams, metadata SEO dinamici e sitemap.xml.", technology: "Next.js", difficulty: "Intermedio", points: 35, estimatedTime: "25 min", completedBy: 420, isCompleted: false, category: "nextjs" },
  { id: "next-3", title: "Middleware e Auth", description: "Configura il middleware Next.js per proteggere route, gestire redirect e implementare rate limiting.", technology: "Next.js", difficulty: "Avanzato", points: 55, estimatedTime: "35 min", completedBy: 189, isCompleted: false, category: "nextjs" },
  { id: "next-4", title: "Caching e Revalidation", description: "Implementa strategie di caching: ISR, on-demand revalidation, cache tags e stale-while-revalidate.", technology: "Next.js", difficulty: "Avanzato", points: 60, estimatedTime: "40 min", completedBy: 150, isCompleted: false, category: "nextjs" },

  // ──── Vue.js (3) ────
  { id: "vue-1", title: "Composition API Basics", description: "Riscrivi un componente da Options API a Composition API usando ref, reactive, computed e watch.", technology: "Vue.js", difficulty: "Principiante", points: 20, estimatedTime: "20 min", completedBy: 680, isCompleted: false, category: "frontend-frameworks" },
  { id: "vue-2", title: "Vue Router Guards", description: "Implementa navigation guards per autenticazione, gestisci meta fields e lazy loading dei componenti.", technology: "Vue.js", difficulty: "Intermedio", points: 35, estimatedTime: "25 min", completedBy: 380, isCompleted: false, category: "frontend-frameworks" },
  { id: "vue-3", title: "Pinia Store Avanzato", description: "Crea uno store Pinia con getters complessi, actions async e plugin per persistenza.", technology: "Vue.js", difficulty: "Intermedio", points: 35, estimatedTime: "25 min", completedBy: 320, isCompleted: false, category: "frontend-frameworks" },

  // ──── Angular (2) ────
  { id: "ang-1", title: "Angular Reactive Forms", description: "Costruisci un form reattivo con validatori custom, error messages dinamici e form arrays.", technology: "Angular", difficulty: "Intermedio", points: 35, estimatedTime: "30 min", completedBy: 290, isCompleted: false, category: "frontend-frameworks" },
  { id: "ang-2", title: "RxJS Operators Pipeline", description: "Usa switchMap, debounceTime, distinctUntilChanged e catchError per un type-ahead search.", technology: "Angular", difficulty: "Avanzato", points: 50, estimatedTime: "30 min", completedBy: 200, isCompleted: false, category: "frontend-frameworks" },

  // ──── Database (4) ────
  { id: "db-1", title: "SQL Query Complesse", description: "Scrivi query con JOIN, subquery e aggregazioni per estrarre dati da un database relazionale.", technology: "PostgreSQL", difficulty: "Intermedio", points: 35, estimatedTime: "30 min", completedBy: 520, isCompleted: false, category: "database" },
  { id: "db-2", title: "Indici e Query Optimization", description: "Analizza un query plan, crea indici appropriati e ottimizza query lente con EXPLAIN ANALYZE.", technology: "PostgreSQL", difficulty: "Avanzato", points: 50, estimatedTime: "35 min", completedBy: 318, isCompleted: false, category: "database" },
  { id: "db-3", title: "MongoDB Aggregation Pipeline", description: "Costruisci pipeline di aggregazione con $match, $group, $lookup e $unwind per report complessi.", technology: "MongoDB", difficulty: "Intermedio", points: 40, estimatedTime: "30 min", completedBy: 380, isCompleted: false, category: "database" },
  { id: "db-4", title: "Schema Design NoSQL", description: "Progetta lo schema MongoDB per un e-commerce: embedding vs referencing, denormalizzazione e indici.", technology: "MongoDB", difficulty: "Avanzato", points: 45, estimatedTime: "30 min", completedBy: 250, isCompleted: false, category: "database" },

  // ──── Express.js (3) ────
  { id: "exp-1", title: "REST API con Express", description: "Costruisci un'API RESTful con Express: CRUD, validazione input, error handling middleware.", technology: "Express", difficulty: "Principiante", points: 25, estimatedTime: "25 min", completedBy: 780, isCompleted: false, category: "expressjs" },
  { id: "exp-2", title: "Auth Middleware Express", description: "Implementa JWT authentication: login, refresh token, middleware di protezione route e rate limiting.", technology: "Express", difficulty: "Intermedio", points: 40, estimatedTime: "35 min", completedBy: 450, isCompleted: false, category: "expressjs" },
  { id: "exp-3", title: "Error Handling Robusto", description: "Crea un sistema di error handling centralizzato con classi di errore custom e logging strutturato.", technology: "Express", difficulty: "Intermedio", points: 35, estimatedTime: "25 min", completedBy: 380, isCompleted: false, category: "expressjs" },

  // ──── Tailwind CSS (3) ────
  { id: "tw-1", title: "Component Library con Tailwind", description: "Crea Button, Card, Badge e Input riutilizzabili con varianti usando Tailwind e class-variance-authority.", technology: "Tailwind CSS", difficulty: "Principiante", points: 20, estimatedTime: "20 min", completedBy: 920, isCompleted: false, category: "tailwindcss" },
  { id: "tw-2", title: "Dark Mode & Theming", description: "Implementa dark/light mode con CSS variables e Tailwind. Crea un sistema di colori personalizzabile.", technology: "Tailwind CSS", difficulty: "Intermedio", points: 30, estimatedTime: "25 min", completedBy: 580, isCompleted: false, category: "tailwindcss" },
  { id: "tw-3", title: "Layout Responsivo Avanzato", description: "Ricrea una landing page complessa con Tailwind: container queries, responsive typography e grid avanzato.", technology: "Tailwind CSS", difficulty: "Intermedio", points: 35, estimatedTime: "30 min", completedBy: 430, isCompleted: false, category: "tailwindcss" },

  // ──── Git (3) ────
  { id: "git-1", title: "Git Branching Strategy", description: "Simula un workflow Git Flow: feature branch, hotfix, release e gestisci merge conflicts.", technology: "Git", difficulty: "Principiante", points: 15, estimatedTime: "15 min", completedBy: 1100, isCompleted: false, category: "git" },
  { id: "git-2", title: "Interactive Rebase", description: "Riscrivi la cronologia: squash commits, reorder, edit messages e gestisci rebase su branch condivisi.", technology: "Git", difficulty: "Intermedio", points: 30, estimatedTime: "25 min", completedBy: 420, isCompleted: false, category: "git" },
  { id: "git-3", title: "Git Hooks e Automazione", description: "Configura pre-commit, commit-msg e pre-push hooks per lint, format e validazione automatica.", technology: "Git", difficulty: "Intermedio", points: 30, estimatedTime: "20 min", completedBy: 360, isCompleted: false, category: "git" },

  // ──── DevOps & Deploy (3) ────
  { id: "devops-1", title: "Dockerfile Multi-stage", description: "Crea un Dockerfile multi-stage per un'app Node.js: build, test e production image ottimizzata.", technology: "Docker", difficulty: "Intermedio", points: 35, estimatedTime: "30 min", completedBy: 380, isCompleted: false, category: "devops" },
  { id: "devops-2", title: "Docker Compose Full Stack", description: "Configura docker-compose per app Node.js + PostgreSQL + Redis con volumi, network e health checks.", technology: "Docker", difficulty: "Intermedio", points: 40, estimatedTime: "35 min", completedBy: 290, isCompleted: false, category: "devops" },
  { id: "devops-3", title: "CI/CD Pipeline con GitHub Actions", description: "Crea una pipeline CI/CD: lint, test, build, deploy preview e deploy production con GitHub Actions.", technology: "Git", difficulty: "Avanzato", points: 55, estimatedTime: "40 min", completedBy: 210, isCompleted: false, category: "devops" },

  // ──── Sicurezza Web (3) ────
  { id: "sec-1", title: "Prevenire XSS Attacks", description: "Identifica e correggi vulnerabilità XSS: sanitizzazione input, Content Security Policy e escaping.", technology: "JavaScript", difficulty: "Intermedio", points: 35, estimatedTime: "25 min", completedBy: 410, isCompleted: false, category: "sicurezza" },
  { id: "sec-2", title: "SQL Injection Prevention", description: "Individua query vulnerabili e correggile con prepared statements, ORM e input validation.", technology: "PostgreSQL", difficulty: "Intermedio", points: 40, estimatedTime: "25 min", completedBy: 380, isCompleted: false, category: "sicurezza" },
  { id: "sec-3", title: "HTTPS e Security Headers", description: "Configura HTTPS, HSTS, CSP, X-Frame-Options e implementa rate limiting su un server Express.", technology: "Node.js", difficulty: "Avanzato", points: 45, estimatedTime: "30 min", completedBy: 220, isCompleted: false, category: "sicurezza" },

  // ──── Testing (3) ────
  { id: "test-1", title: "Unit Testing con Jest", description: "Scrivi unit test per funzioni pure: setup, assertions, mocking e code coverage al 90%+.", technology: "JavaScript", difficulty: "Principiante", points: 20, estimatedTime: "20 min", completedBy: 680, isCompleted: false, category: "testing" },
  { id: "test-2", title: "Testing React con RTL", description: "Testa componenti React con React Testing Library: render, user events, async e accessibility.", technology: "React", difficulty: "Intermedio", points: 40, estimatedTime: "30 min", completedBy: 350, isCompleted: false, category: "testing" },
  { id: "test-3", title: "E2E Testing con Playwright", description: "Scrivi test end-to-end per un e-commerce: navigazione, form, pagamento e visual regression.", technology: "JavaScript", difficulty: "Avanzato", points: 55, estimatedTime: "40 min", completedBy: 180, isCompleted: false, category: "testing" },

  // ──── Performance (2) ────
  { id: "perf-1", title: "Web Vitals Optimization", description: "Analizza e ottimizza LCP, FID e CLS su una pagina reale. Usa Lighthouse e Web Vitals API.", technology: "JavaScript", difficulty: "Intermedio", points: 35, estimatedTime: "30 min", completedBy: 310, isCompleted: false, category: "performance" },
  { id: "perf-2", title: "Bundle Size & Code Splitting", description: "Riduci il bundle: tree shaking, dynamic import, lazy loading e analisi con webpack-bundle-analyzer.", technology: "React", difficulty: "Avanzato", points: 50, estimatedTime: "35 min", completedBy: 220, isCompleted: false, category: "performance" },

  // ──── UI/UX Design (2) ────
  { id: "ux-1", title: "Sistema di Design Tokens", description: "Crea un sistema di design token con CSS variables: colori, spacing, typography e breakpoints.", technology: "CSS", difficulty: "Intermedio", points: 30, estimatedTime: "25 min", completedBy: 380, isCompleted: false, category: "ui-ux" },
  { id: "ux-2", title: "Microinterazioni con CSS", description: "Implementa microinterazioni: bottoni con feedback, skeleton loading, page transitions e tooltip animati.", technology: "CSS", difficulty: "Intermedio", points: 35, estimatedTime: "30 min", completedBy: 310, isCompleted: false, category: "ui-ux" },

  // ──── Prisma ORM (2) ────
  { id: "prisma-1", title: "Prisma Schema & Migrations", description: "Progetta uno schema Prisma con relazioni 1:N, N:M, enum e genera le migration. Seeding incluso.", technology: "Prisma", difficulty: "Principiante", points: 25, estimatedTime: "25 min", completedBy: 560, isCompleted: false, category: "database" },
  { id: "prisma-2", title: "Query Prisma Avanzate", description: "Usa Prisma Client per query complesse: include nested, where con OR/AND, transactions e raw SQL.", technology: "Prisma", difficulty: "Intermedio", points: 35, estimatedTime: "25 min", completedBy: 380, isCompleted: false, category: "database" },
];

export const DAILY_CHALLENGES = [
  { title: "Promise.all vs Promise.allSettled", description: "Gestisci chiamate API parallele usando sia Promise.all che Promise.allSettled. Mostra la differenza di comportamento quando una promise fallisce.", technology: "JavaScript", difficulty: "Intermedio" as const, points: 100 },
  { title: "CSS Container Queries", description: "Riscrivi un layout responsive usando container queries al posto delle media queries tradizionali.", technology: "CSS", difficulty: "Avanzato" as const, points: 120 },
  { title: "React Suspense & Error Boundary", description: "Implementa data fetching con Suspense e gestisci errori con un Error Boundary personalizzato.", technology: "React", difficulty: "Intermedio" as const, points: 100 },
  { title: "TypeScript Branded Types", description: "Crea branded types per distinguere UserId da PostId a compile-time. Implementa un type-safe ID system.", technology: "TypeScript", difficulty: "Avanzato" as const, points: 120 },
  { title: "Git Bisect Challenge", description: "Usa git bisect per trovare il commit che ha introdotto un bug in un repository di esempio.", technology: "Git", difficulty: "Intermedio" as const, points: 80 },
];
