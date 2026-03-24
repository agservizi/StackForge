// ══════════════════════════════════════════════════════════════════════════════
// STACKFORGE — CATALOGO CORSI COMPLETO
// 144 corsi professionali organizzati in 22 macro-categorie
// ══════════════════════════════════════════════════════════════════════════════

export const COURSE_CATEGORIES = [
  { id: "1", name: "Fondamentali Web", slug: "fondamentali", description: "Le basi imprescindibili per ogni sviluppatore", color: "#6366F1" },
  { id: "2", name: "HTML", slug: "html", description: "Struttura e semantica del web", color: "#E34F26" },
  { id: "3", name: "CSS", slug: "css", description: "Stili, layout e design responsive", color: "#1572B6" },
  { id: "4", name: "JavaScript", slug: "javascript", description: "Il linguaggio del web moderno", color: "#F7DF1E" },
  { id: "5", name: "TypeScript", slug: "typescript", description: "JavaScript tipizzato e scalabile", color: "#3178C6" },
  { id: "6", name: "PHP", slug: "php", description: "Sviluppo backend classico e moderno", color: "#777BB4" },
  { id: "7", name: "Node.js", slug: "nodejs", description: "JavaScript lato server", color: "#339933" },
  { id: "8", name: "React", slug: "react", description: "Libreria UI per interfacce moderne", color: "#61DAFB" },
  { id: "9", name: "Next.js", slug: "nextjs", description: "Framework React full-stack", color: "#000000" },
  { id: "10", name: "Vue.js & Angular", slug: "frontend-frameworks", description: "Framework frontend alternativi", color: "#4FC08D" },
  { id: "11", name: "Database", slug: "database", description: "SQL, NoSQL e data modeling", color: "#4169E1" },
  { id: "12", name: "API & Web Services", slug: "api", description: "REST, GraphQL e integrazione", color: "#FF6B6B" },
  { id: "13", name: "Git & GitHub", slug: "git", description: "Version control e collaborazione", color: "#F05032" },
  { id: "14", name: "Express.js", slug: "expressjs", description: "Framework backend per Node.js", color: "#353535" },
  { id: "15", name: "Tailwind CSS", slug: "tailwindcss", description: "Utility-first CSS framework", color: "#06B6D4" },
  { id: "16", name: "DevOps & Deploy", slug: "devops", description: "CI/CD, Docker e cloud", color: "#2496ED" },
  { id: "17", name: "Sicurezza Web", slug: "sicurezza", description: "Protezione e best practices", color: "#EF4444" },
  { id: "18", name: "Testing", slug: "testing", description: "Unit, integration ed E2E testing", color: "#22C55E" },
  { id: "19", name: "Performance", slug: "performance", description: "Ottimizzazione e velocità", color: "#F59E0B" },
  { id: "20", name: "UI/UX Design", slug: "ui-ux", description: "Design e user experience", color: "#EC4899" },
  { id: "21", name: "CMS & WordPress", slug: "cms", description: "Content management systems", color: "#21759B" },
  { id: "22", name: "Progetti Pratici", slug: "progetti", description: "Impara costruendo progetti reali", color: "#8B5CF6" },
] as const;

export type CourseCategory = typeof COURSE_CATEGORIES[number]["slug"];

export const MOCK_COURSES = [
  // ══════════════════════════════════════════════════════════════
  // 1. FONDAMENTALI WEB (5 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "1", title: "Introduzione allo Sviluppo Web", slug: "introduzione-sviluppo-web", category: "fondamentali",
    description: "Il punto di partenza perfetto: scopri come funzionano i siti web, i browser e l'ecosistema dello sviluppatore moderno. Da HTTP a DevTools.",
    excerpt: "Il tuo primo passo nel web development", level: "BEGINNER" as const, duration: 300,
    technology: "HTML", coverImage: "/courses/intro-web.jpg",
    modules: 6, lessons: 28, enrolled: 2876, rating: 4.8, featured: true, progress: 0,
  },
  {
    id: "2", title: "Come Funziona Internet", slug: "come-funziona-internet", category: "fondamentali",
    description: "DNS, HTTP/HTTPS, TCP/IP, server e client. Comprendi l'infrastruttura di rete su cui si basa ogni applicazione web.",
    excerpt: "Comprendi il web dalla base", level: "BEGINNER" as const, duration: 240,
    technology: "HTML", coverImage: "/courses/internet.jpg",
    modules: 5, lessons: 22, enrolled: 1543, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "3", title: "Terminale e Linea di Comando", slug: "terminale-linea-comando", category: "fondamentali",
    description: "Impara a usare il terminale come un professionista. Navigazione, gestione file, permessi, script bash e automazione quotidiana.",
    excerpt: "Padroneggia il terminale", level: "BEGINNER" as const, duration: 360,
    technology: "Git", coverImage: "/courses/terminal.jpg",
    modules: 7, lessons: 32, enrolled: 1234, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "4", title: "Strumenti dello Sviluppatore", slug: "strumenti-sviluppatore", category: "fondamentali",
    description: "VS Code, Chrome DevTools, estensioni essenziali, debugging, emmet e produttività. L'arsenale di ogni dev moderno.",
    excerpt: "Setup professionale del tuo ambiente", level: "BEGINNER" as const, duration: 300,
    technology: "JavaScript", coverImage: "/courses/devtools.jpg",
    modules: 6, lessons: 26, enrolled: 987, rating: 4.5, featured: false, progress: 0,
  },
  {
    id: "5", title: "Logica di Programmazione", slug: "logica-programmazione", category: "fondamentali",
    description: "Variabili, condizioni, cicli, funzioni e problem solving. Costruisci il pensiero computazionale prima di scrivere una riga di codice.",
    excerpt: "Pensa come un programmatore", level: "BEGINNER" as const, duration: 420,
    technology: "JavaScript", coverImage: "/courses/logic.jpg",
    modules: 8, lessons: 38, enrolled: 2134, rating: 4.8, featured: true, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 2. HTML (8 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "6", title: "HTML5 Fondamentale", slug: "html5-fondamentale", category: "html",
    description: "Dalle basi assolute alla padronanza: tag, attributi, struttura del documento, liste, tabelle, link e immagini. Il fondamento di ogni sito web.",
    excerpt: "Padroneggia HTML5 dal principio", level: "BEGINNER" as const, duration: 480,
    technology: "HTML", coverImage: "/courses/html.jpg",
    modules: 8, lessons: 42, enrolled: 3243, rating: 4.8, featured: true, progress: 65,
  },
  {
    id: "7", title: "HTML Semantico e Accessibilità", slug: "html-semantico-accessibilita", category: "html",
    description: "Header, nav, main, article, section, aside, footer. Scrivi HTML che sia leggibile dai motori di ricerca e dagli screen reader.",
    excerpt: "Scrivi HTML che ha significato", level: "BEGINNER" as const, duration: 360,
    technology: "HTML", coverImage: "/courses/html-semantic.jpg",
    modules: 6, lessons: 30, enrolled: 1456, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "8", title: "HTML Form e Validazione", slug: "html-form-validazione", category: "html",
    description: "Input, select, textarea, radio, checkbox, date picker. Validazione nativa HTML5, pattern, required e custom messages.",
    excerpt: "Form professionali e validati", level: "BEGINNER" as const, duration: 300,
    technology: "HTML", coverImage: "/courses/html-forms.jpg",
    modules: 5, lessons: 24, enrolled: 1123, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "9", title: "HTML5 Multimedia e Canvas", slug: "html5-multimedia-canvas", category: "html",
    description: "Gestisci audio, video e elementi multimediali. Introduzione a Canvas per grafica 2D e animazioni direttamente nel browser.",
    excerpt: "Audio, video e grafica nel browser", level: "INTERMEDIATE" as const, duration: 420,
    technology: "HTML", coverImage: "/courses/html-multimedia.jpg",
    modules: 7, lessons: 34, enrolled: 678, rating: 4.5, featured: false, progress: 0,
  },
  {
    id: "10", title: "HTML5 API: Storage, Geolocation e Workers", slug: "html5-api-avanzate", category: "html",
    description: "LocalStorage, SessionStorage, Geolocation API, Web Workers, Drag & Drop, History API. Sfrutta il potenziale nascosto di HTML5.",
    excerpt: "Le API native del browser", level: "INTERMEDIATE" as const, duration: 480,
    technology: "HTML", coverImage: "/courses/html-api.jpg",
    modules: 8, lessons: 38, enrolled: 543, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "11", title: "SEO On-Page e HTML Strutturato", slug: "seo-onpage-html-strutturato", category: "html",
    description: "Meta tag, Open Graph, Schema.org, structured data, sitemap e robots.txt. Ottimizza il tuo HTML per i motori di ricerca.",
    excerpt: "HTML ottimizzato per Google", level: "INTERMEDIATE" as const, duration: 360,
    technology: "HTML", coverImage: "/courses/html-seo.jpg",
    modules: 6, lessons: 28, enrolled: 876, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "12", title: "HTML Email Template Design", slug: "html-email-template", category: "html",
    description: "Crea template email compatibili con tutti i client: tabelle per layout, inline CSS, media queries e testing cross-client.",
    excerpt: "Email HTML che funzionano ovunque", level: "INTERMEDIATE" as const, duration: 300,
    technology: "HTML", coverImage: "/courses/html-email.jpg",
    modules: 5, lessons: 22, enrolled: 432, rating: 4.4, featured: false, progress: 0,
  },
  {
    id: "13", title: "Web Components Nativi", slug: "web-components-nativi", category: "html",
    description: "Custom Elements, Shadow DOM, HTML Templates e Slots. Crea componenti riutilizzabili senza framework esterni.",
    excerpt: "Componenti nativi del browser", level: "ADVANCED" as const, duration: 420,
    technology: "HTML", coverImage: "/courses/web-components.jpg",
    modules: 7, lessons: 32, enrolled: 321, rating: 4.5, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 3. CSS (10 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "14", title: "CSS Fondamentale", slug: "css-fondamentale", category: "css",
    description: "Selettori, box model, colori, font, sfondi, bordi e styling base. Tutto quello che serve per iniziare a dare stile alle pagine web.",
    excerpt: "Le basi dello stile web", level: "BEGINNER" as const, duration: 420,
    technology: "CSS", coverImage: "/courses/css.jpg",
    modules: 7, lessons: 36, enrolled: 2567, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "15", title: "CSS Selettori e Specificità", slug: "css-selettori-specificita", category: "css",
    description: "Selettori complessi, pseudo-classi, pseudo-elementi, combinatori e cascade. Comprendi la specificità per evitare !important.",
    excerpt: "Domina i selettori CSS", level: "BEGINNER" as const, duration: 300,
    technology: "CSS", coverImage: "/courses/css-selectors.jpg",
    modules: 5, lessons: 24, enrolled: 1234, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "16", title: "CSS Flexbox Completo", slug: "css-flexbox-completo", category: "css",
    description: "Allineamento, distribuzione, wrapping, ordering e layout complessi con Flexbox. Dal concetto alla pratica con 20+ esercizi.",
    excerpt: "Layout flessibili con Flexbox", level: "BEGINNER" as const, duration: 360,
    technology: "CSS", coverImage: "/courses/css-flexbox.jpg",
    modules: 6, lessons: 30, enrolled: 1876, rating: 4.8, featured: true, progress: 0,
  },
  {
    id: "17", title: "CSS Grid Layout Completo", slug: "css-grid-completo", category: "css",
    description: "Grid template, areas, auto-fill, auto-fit, subgrid e layout avanzati. Costruisci qualsiasi layout con CSS Grid.",
    excerpt: "Layout bidimensionali con Grid", level: "INTERMEDIATE" as const, duration: 420,
    technology: "CSS", coverImage: "/courses/css-grid.jpg",
    modules: 7, lessons: 34, enrolled: 1432, rating: 4.8, featured: false, progress: 0,
  },
  {
    id: "18", title: "CSS Responsive Design e Media Queries", slug: "css-responsive-design", category: "css",
    description: "Mobile-first, breakpoint, media queries, viewport units, clamp() e design fluido. Siti perfetti su ogni dispositivo.",
    excerpt: "Design responsive professionale", level: "BEGINNER" as const, duration: 360,
    technology: "CSS", coverImage: "/courses/css-responsive.jpg",
    modules: 6, lessons: 28, enrolled: 2134, rating: 4.9, featured: true, progress: 30,
  },
  {
    id: "19", title: "CSS Animazioni e Transizioni", slug: "css-animazioni-transizioni", category: "css",
    description: "Transition, transform, @keyframes, animation, cubic-bezier e micro-interazioni. Dai vita alle tue interfacce.",
    excerpt: "Animazioni fluide con CSS puro", level: "INTERMEDIATE" as const, duration: 420,
    technology: "CSS", coverImage: "/courses/css-animations.jpg",
    modules: 7, lessons: 36, enrolled: 1098, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "20", title: "CSS Custom Properties e Theming", slug: "css-custom-properties-theming", category: "css",
    description: "Variabili CSS, theming dinamico, dark mode, design tokens e sistemi di colore. CSS moderno per progetti scalabili.",
    excerpt: "Variabili CSS e temi dinamici", level: "INTERMEDIATE" as const, duration: 300,
    technology: "CSS", coverImage: "/courses/css-variables.jpg",
    modules: 5, lessons: 24, enrolled: 765, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "21", title: "Sass e SCSS Completo", slug: "sass-scss-completo", category: "css",
    description: "Variabili, nesting, mixin, extend, funzioni, partials e architettura di progetto con Sass. Preprocessore CSS professionale.",
    excerpt: "CSS potenziato con Sass", level: "INTERMEDIATE" as const, duration: 420,
    technology: "CSS", coverImage: "/courses/sass.jpg",
    modules: 7, lessons: 32, enrolled: 876, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "22", title: "CSS Architecture: BEM e Metodologie", slug: "css-architecture-bem", category: "css",
    description: "BEM, OOCSS, SMACSS, ITCSS e Atomic CSS. Organizza il tuo CSS per progetti grandi e team numerosi.",
    excerpt: "CSS scalabile e manutenibile", level: "ADVANCED" as const, duration: 360,
    technology: "CSS", coverImage: "/courses/css-architecture.jpg",
    modules: 6, lessons: 26, enrolled: 456, rating: 4.5, featured: false, progress: 0,
  },
  {
    id: "23", title: "CSS Moderno: Container Queries e Nesting", slug: "css-moderno-container-queries", category: "css",
    description: "Container queries, CSS nesting, :has(), @layer, @scope e le ultime novità CSS. Il futuro è già qui.",
    excerpt: "Le novità CSS più recenti", level: "ADVANCED" as const, duration: 360,
    technology: "CSS", coverImage: "/courses/css-modern.jpg",
    modules: 6, lessons: 28, enrolled: 345, rating: 4.7, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 4. JAVASCRIPT (12 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "24", title: "JavaScript Fondamentale", slug: "javascript-fondamentale", category: "javascript",
    description: "Variabili, tipi di dati, operatori, condizioni, cicli, funzioni e array. Le fondamenta solide per ogni sviluppatore JavaScript.",
    excerpt: "JS dalla A alla Z", level: "BEGINNER" as const, duration: 720,
    technology: "JavaScript", coverImage: "/courses/js.jpg",
    modules: 12, lessons: 64, enrolled: 3456, rating: 4.8, featured: true, progress: 0,
  },
  {
    id: "25", title: "JavaScript DOM e Eventi", slug: "javascript-dom-eventi", category: "javascript",
    description: "Seleziona, crea, modifica e rimuovi elementi. Event listener, event delegation, bubbling e manipolazione dinamica delle pagine.",
    excerpt: "Manipola il DOM come un pro", level: "BEGINNER" as const, duration: 480,
    technology: "JavaScript", coverImage: "/courses/js-dom.jpg",
    modules: 8, lessons: 42, enrolled: 2345, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "26", title: "JavaScript ES6+ Completo", slug: "javascript-es6-completo", category: "javascript",
    description: "Arrow functions, destructuring, spread/rest, template literals, Map, Set, Symbol, optional chaining e tutte le features moderne.",
    excerpt: "JavaScript moderno al 100%", level: "INTERMEDIATE" as const, duration: 540,
    technology: "JavaScript", coverImage: "/courses/js-es6.jpg",
    modules: 9, lessons: 48, enrolled: 1987, rating: 4.9, featured: true, progress: 0,
  },
  {
    id: "27", title: "JavaScript Asincrono: Promise e Async/Await", slug: "javascript-asincrono-promise", category: "javascript",
    description: "Callback, Promise, async/await, Promise.all, Promise.race, error handling asincrono e fetch API. Padroneggia il codice asincrono.",
    excerpt: "Padroneggia il codice asincrono", level: "INTERMEDIATE" as const, duration: 480,
    technology: "JavaScript", coverImage: "/courses/js-async.jpg",
    modules: 8, lessons: 40, enrolled: 1876, rating: 4.8, featured: false, progress: 0,
  },
  {
    id: "28", title: "JavaScript OOP: Classi e Prototipi", slug: "javascript-oop-classi", category: "javascript",
    description: "Prototypal inheritance, classi ES6, constructor, static methods, private fields, getter/setter e pattern OOP in JavaScript.",
    excerpt: "OOP completa in JavaScript", level: "INTERMEDIATE" as const, duration: 420,
    technology: "JavaScript", coverImage: "/courses/js-oop.jpg",
    modules: 7, lessons: 36, enrolled: 1234, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "29", title: "JavaScript Functional Programming", slug: "javascript-functional-programming", category: "javascript",
    description: "Pure functions, immutabilità, higher-order functions, closures, currying, composition e monadi. Paradigma funzionale in JS.",
    excerpt: "Paradigma funzionale in JS", level: "ADVANCED" as const, duration: 480,
    technology: "JavaScript", coverImage: "/courses/js-fp.jpg",
    modules: 8, lessons: 38, enrolled: 654, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "30", title: "JavaScript Design Patterns", slug: "javascript-design-patterns", category: "javascript",
    description: "Singleton, Observer, Factory, Module, Mediator, Decorator, Strategy e altri pattern essenziali per codice professionale.",
    excerpt: "Pattern per codice eccellente", level: "ADVANCED" as const, duration: 540,
    technology: "JavaScript", coverImage: "/courses/js-patterns.jpg",
    modules: 9, lessons: 44, enrolled: 876, rating: 4.8, featured: false, progress: 0,
  },
  {
    id: "31", title: "JavaScript Strutture Dati e Algoritmi", slug: "javascript-strutture-dati-algoritmi", category: "javascript",
    description: "Array, LinkedList, Stack, Queue, Tree, Graph, HashMap. Sorting, searching, ricorsione e complessità algoritmica in JavaScript.",
    excerpt: "Algoritmi e data structures", level: "ADVANCED" as const, duration: 720,
    technology: "JavaScript", coverImage: "/courses/js-algorithms.jpg",
    modules: 12, lessons: 58, enrolled: 765, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "32", title: "JavaScript Regular Expressions", slug: "javascript-regex", category: "javascript",
    description: "Pattern matching, gruppi, lookahead, lookbehind, quantificatori e flag. Regex dalla teoria alla pratica con esercizi reali.",
    excerpt: "Regex senza più paura", level: "INTERMEDIATE" as const, duration: 300,
    technology: "JavaScript", coverImage: "/courses/js-regex.jpg",
    modules: 5, lessons: 24, enrolled: 543, rating: 4.5, featured: false, progress: 0,
  },
  {
    id: "33", title: "JavaScript Error Handling e Debugging", slug: "javascript-error-handling", category: "javascript",
    description: "Try/catch, custom errors, stack traces, breakpoint, console API avanzata, source maps e strategie di debugging efficaci.",
    excerpt: "Debug come un professionista", level: "BEGINNER" as const, duration: 300,
    technology: "JavaScript", coverImage: "/courses/js-debug.jpg",
    modules: 5, lessons: 26, enrolled: 987, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "34", title: "JavaScript Modules e Build Tools", slug: "javascript-modules-build-tools", category: "javascript",
    description: "ES Modules, CommonJS, bundler (Vite, Webpack), tree-shaking, code splitting e ottimizzazione del build pipeline.",
    excerpt: "Moduli e tooling moderno", level: "INTERMEDIATE" as const, duration: 360,
    technology: "JavaScript", coverImage: "/courses/js-modules.jpg",
    modules: 6, lessons: 28, enrolled: 654, rating: 4.5, featured: false, progress: 0,
  },
  {
    id: "35", title: "JavaScript Web API Avanzate", slug: "javascript-web-api-avanzate", category: "javascript",
    description: "Fetch, Intersection Observer, Resize Observer, Web Animations, Clipboard, Notifications e Speech API. Il browser è più potente di quanto pensi.",
    excerpt: "Sfrutta le API del browser", level: "INTERMEDIATE" as const, duration: 420,
    technology: "JavaScript", coverImage: "/courses/js-webapi.jpg",
    modules: 7, lessons: 34, enrolled: 543, rating: 4.6, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 5. TYPESCRIPT (6 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "36", title: "TypeScript Fondamentale", slug: "typescript-fondamentale", category: "typescript",
    description: "Tipi base, interfacce, type alias, enum, union types, type narrowing e configurazione tsconfig. Da JavaScript a TypeScript.",
    excerpt: "Da JS a TS in modo naturale", level: "BEGINNER" as const, duration: 480,
    technology: "TypeScript", coverImage: "/courses/ts.jpg",
    modules: 8, lessons: 42, enrolled: 1876, rating: 4.8, featured: true, progress: 0,
  },
  {
    id: "37", title: "TypeScript Tipi Avanzati e Generics", slug: "typescript-tipi-avanzati-generics", category: "typescript",
    description: "Generics, conditional types, mapped types, utility types (Partial, Required, Pick, Omit), template literal types e infer.",
    excerpt: "Tipi avanzati per codice robusto", level: "INTERMEDIATE" as const, duration: 480,
    technology: "TypeScript", coverImage: "/courses/ts-advanced.jpg",
    modules: 8, lessons: 38, enrolled: 987, rating: 4.8, featured: false, progress: 0,
  },
  {
    id: "38", title: "TypeScript con React", slug: "typescript-con-react", category: "typescript",
    description: "Tipizzazione di components, props, hooks, eventi, context, forme e API calls. React + TypeScript per progetti production-ready.",
    excerpt: "React tipizzato al massimo", level: "INTERMEDIATE" as const, duration: 420,
    technology: "TypeScript", coverImage: "/courses/ts-react.jpg",
    modules: 7, lessons: 34, enrolled: 1234, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "39", title: "TypeScript con Node.js", slug: "typescript-con-nodejs", category: "typescript",
    description: "Setup TS con Node.js, tipizzazione Express, Prisma, middleware, validazione Zod e pattern backend type-safe.",
    excerpt: "Backend type-safe con Node.js", level: "INTERMEDIATE" as const, duration: 420,
    technology: "TypeScript", coverImage: "/courses/ts-node.jpg",
    modules: 7, lessons: 32, enrolled: 876, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "40", title: "TypeScript Design Patterns", slug: "typescript-design-patterns", category: "typescript",
    description: "Builder, Repository, Dependency Injection, Strategy, Observer e altri pattern implementati con la potenza del type system.",
    excerpt: "Pattern tipizzati e scalabili", level: "ADVANCED" as const, duration: 480,
    technology: "TypeScript", coverImage: "/courses/ts-patterns.jpg",
    modules: 8, lessons: 36, enrolled: 432, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "41", title: "TypeScript Configurazione e Tooling", slug: "typescript-configurazione-tooling", category: "typescript",
    description: "tsconfig completo, project references, declaration files, path aliases, eslint, prettier e pipeline di compilazione ottimizzata.",
    excerpt: "Setup TS professionale", level: "INTERMEDIATE" as const, duration: 300,
    technology: "TypeScript", coverImage: "/courses/ts-tooling.jpg",
    modules: 5, lessons: 22, enrolled: 543, rating: 4.5, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 6. PHP (8 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "42", title: "PHP Fondamentale", slug: "php-fondamentale", category: "php",
    description: "Sintassi, variabili, tipi, condizioni, cicli, funzioni, array e stringhe. Le basi di PHP per iniziare lo sviluppo server-side.",
    excerpt: "Le basi del backend con PHP", level: "BEGINNER" as const, duration: 540,
    technology: "PHP", coverImage: "/courses/php.jpg",
    modules: 9, lessons: 48, enrolled: 1567, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "43", title: "PHP OOP Completo", slug: "php-oop-completo", category: "php",
    description: "Classi, oggetti, ereditarietà, interfacce, traits, namespace, autoloading, SOLID principles e design pattern in PHP.",
    excerpt: "Programmazione ad oggetti in PHP", level: "INTERMEDIATE" as const, duration: 480,
    technology: "PHP", coverImage: "/courses/php-oop.jpg",
    modules: 8, lessons: 40, enrolled: 987, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "44", title: "PHP e MySQL: CRUD Completo", slug: "php-mysql-crud", category: "php",
    description: "PDO, prepared statements, CRUD operations, relazioni, join, transazioni e sicurezza SQL injection. PHP connesso al database.",
    excerpt: "PHP e database in pratica", level: "INTERMEDIATE" as const, duration: 480,
    technology: "PHP", coverImage: "/courses/php-mysql.jpg",
    modules: 8, lessons: 42, enrolled: 1234, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "45", title: "Laravel: Le Basi", slug: "laravel-le-basi", category: "php",
    description: "Installazione, routing, controller, Blade templates, Eloquent ORM, migration, form validation e autenticazione con Laravel.",
    excerpt: "Inizia con il framework PHP #1", level: "INTERMEDIATE" as const, duration: 720,
    technology: "Laravel", coverImage: "/courses/laravel.jpg",
    modules: 12, lessons: 58, enrolled: 1432, rating: 4.8, featured: true, progress: 0,
  },
  {
    id: "46", title: "Laravel Avanzato", slug: "laravel-avanzato", category: "php",
    description: "Queues, events, broadcasting, API resources, policies, testing, Livewire e deployment. Laravel a livello professionale.",
    excerpt: "Laravel per produzione", level: "ADVANCED" as const, duration: 600,
    technology: "Laravel", coverImage: "/courses/laravel-advanced.jpg",
    modules: 10, lessons: 48, enrolled: 654, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "47", title: "PHP REST API Development", slug: "php-rest-api-development", category: "php",
    description: "Costruisci API RESTful con PHP puro e Laravel. Autenticazione JWT, rate limiting, versioning, CORS e documentazione.",
    excerpt: "API professionali con PHP", level: "INTERMEDIATE" as const, duration: 420,
    technology: "PHP", coverImage: "/courses/php-api.jpg",
    modules: 7, lessons: 34, enrolled: 765, rating: 4.5, featured: false, progress: 0,
  },
  {
    id: "48", title: "PHP Testing con PHPUnit", slug: "php-testing-phpunit", category: "php",
    description: "Unit test, feature test, mocking, database testing, browser testing con Dusk e CI integration. Testing PHP professionale.",
    excerpt: "Testa il tuo codice PHP", level: "INTERMEDIATE" as const, duration: 360,
    technology: "PHP", coverImage: "/courses/php-testing.jpg",
    modules: 6, lessons: 28, enrolled: 432, rating: 4.5, featured: false, progress: 0,
  },
  {
    id: "49", title: "PHP Security Best Practices", slug: "php-security-best-practices", category: "php",
    description: "SQL injection, XSS, CSRF, session hijacking, password hashing, input sanitization e OWASP guideline per PHP.",
    excerpt: "Sicurezza nel codice PHP", level: "ADVANCED" as const, duration: 360,
    technology: "PHP", coverImage: "/courses/php-security.jpg",
    modules: 6, lessons: 26, enrolled: 345, rating: 4.6, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 7. NODE.JS (8 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "50", title: "Node.js Fondamentale", slug: "nodejs-fondamentale", category: "nodejs",
    description: "Event loop, moduli core, npm, file system, streams, buffer e HTTP server. JavaScript sul server dalle fondamenta.",
    excerpt: "JavaScript lato server", level: "BEGINNER" as const, duration: 540,
    technology: "Node.js", coverImage: "/courses/node.jpg",
    modules: 9, lessons: 48, enrolled: 2345, rating: 4.7, featured: true, progress: 0,
  },
  {
    id: "51", title: "Node.js File System e Streams", slug: "nodejs-filesystem-streams", category: "nodejs",
    description: "Lettura/scrittura file, directory, watch, readable/writable/transform streams, piping e gestione file su larga scala.",
    excerpt: "Gestione file avanzata", level: "INTERMEDIATE" as const, duration: 360,
    technology: "Node.js", coverImage: "/courses/node-fs.jpg",
    modules: 6, lessons: 28, enrolled: 765, rating: 4.5, featured: false, progress: 0,
  },
  {
    id: "52", title: "Node.js REST API Completa", slug: "nodejs-rest-api-completa", category: "nodejs",
    description: "Architettura MVC, routing, middleware, validazione, error handling, paginazione e rate limiting. API backend di livello professionale.",
    excerpt: "Backend API con Node.js", level: "INTERMEDIATE" as const, duration: 600,
    technology: "Node.js", coverImage: "/courses/node-api.jpg",
    modules: 10, lessons: 52, enrolled: 1876, rating: 4.8, featured: false, progress: 0,
  },
  {
    id: "53", title: "Node.js Autenticazione e Autorizzazione", slug: "nodejs-auth", category: "nodejs",
    description: "JWT, OAuth 2.0, Passport.js, sessioni, refresh token, RBAC, 2FA e strategie di autenticazione production-ready.",
    excerpt: "Auth completa per Node.js", level: "INTERMEDIATE" as const, duration: 480,
    technology: "Node.js", coverImage: "/courses/node-auth.jpg",
    modules: 8, lessons: 38, enrolled: 1234, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "54", title: "Node.js Real-time con WebSocket", slug: "nodejs-realtime-websocket", category: "nodejs",
    description: "WebSocket nativi, Socket.io, rooms, namespaces, broadcasting, chat real-time e notifiche push server-side.",
    excerpt: "Applicazioni real-time", level: "ADVANCED" as const, duration: 480,
    technology: "Node.js", coverImage: "/courses/node-websocket.jpg",
    modules: 8, lessons: 36, enrolled: 654, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "55", title: "Node.js Microservizi", slug: "nodejs-microservizi", category: "nodejs",
    description: "Architettura a microservizi, message queue (RabbitMQ), gRPC, API gateway, service discovery e orchestrazione.",
    excerpt: "Architettura distribuita con Node", level: "ADVANCED" as const, duration: 600,
    technology: "Node.js", coverImage: "/courses/node-micro.jpg",
    modules: 10, lessons: 46, enrolled: 432, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "56", title: "Node.js Testing Completo", slug: "nodejs-testing-completo", category: "nodejs",
    description: "Jest, Supertest, mock, stub, integration test, database test, test coverage e CI/CD pipeline per test automatici.",
    excerpt: "Test il tuo backend Node.js", level: "INTERMEDIATE" as const, duration: 420,
    technology: "Node.js", coverImage: "/courses/node-testing.jpg",
    modules: 7, lessons: 34, enrolled: 567, rating: 4.5, featured: false, progress: 0,
  },
  {
    id: "57", title: "Node.js Performance e Scaling", slug: "nodejs-performance-scaling", category: "nodejs",
    description: "Clustering, load balancing, caching con Redis, profiling, memory leak detection, PM2 e horizontal scaling.",
    excerpt: "Node.js ad alte prestazioni", level: "ADVANCED" as const, duration: 480,
    technology: "Node.js", coverImage: "/courses/node-perf.jpg",
    modules: 8, lessons: 36, enrolled: 345, rating: 4.6, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 8. REACT (10 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "58", title: "React Fondamentale", slug: "react-fondamentale", category: "react",
    description: "JSX, componenti, props, state, rendering condizionale, liste, eventi e il modello mentale di React. Il corso perfetto per iniziare.",
    excerpt: "Inizia con React nel modo giusto", level: "BEGINNER" as const, duration: 600,
    technology: "React", coverImage: "/courses/react.jpg",
    modules: 10, lessons: 54, enrolled: 2876, rating: 4.9, featured: true, progress: 0,
  },
  {
    id: "59", title: "React Hooks Completo", slug: "react-hooks-completo", category: "react",
    description: "useState, useEffect, useRef, useMemo, useCallback, useContext, useReducer e custom hooks. Ogni hook spiegato in profondità.",
    excerpt: "Ogni hook React in dettaglio", level: "INTERMEDIATE" as const, duration: 480,
    technology: "React", coverImage: "/courses/react-hooks.jpg",
    modules: 8, lessons: 42, enrolled: 1987, rating: 4.8, featured: false, progress: 0,
  },
  {
    id: "60", title: "React State Management", slug: "react-state-management", category: "react",
    description: "Context API, Zustand, Redux Toolkit, Jotai, Recoil e strategie di gestione dello stato. Scegli lo strumento giusto per il tuo progetto.",
    excerpt: "Gestione stato in React", level: "INTERMEDIATE" as const, duration: 480,
    technology: "React", coverImage: "/courses/react-state.jpg",
    modules: 8, lessons: 40, enrolled: 1345, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "61", title: "React Router e Navigazione", slug: "react-router-navigazione", category: "react",
    description: "React Router v6, route nidificate, layout routes, protected routes, lazy loading, data loaders e navigazione programmatica.",
    excerpt: "Routing moderno in React", level: "INTERMEDIATE" as const, duration: 360,
    technology: "React", coverImage: "/courses/react-router.jpg",
    modules: 6, lessons: 30, enrolled: 1123, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "62", title: "React Form e Validazione", slug: "react-form-validazione", category: "react",
    description: "Controlled/uncontrolled form, React Hook Form, Zod, Yup, gestione errori, form complessi e pattern enterprise.",
    excerpt: "Form React senza dolore", level: "INTERMEDIATE" as const, duration: 360,
    technology: "React", coverImage: "/courses/react-forms.jpg",
    modules: 6, lessons: 28, enrolled: 987, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "63", title: "React Testing Library", slug: "react-testing-library", category: "react",
    description: "Testing Library, Jest, mock di componenti, test di hooks, snapshot testing, user events e testing di form e API.",
    excerpt: "Testa i tuoi componenti React", level: "INTERMEDIATE" as const, duration: 420,
    technology: "React", coverImage: "/courses/react-testing.jpg",
    modules: 7, lessons: 34, enrolled: 765, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "64", title: "React Performance Optimization", slug: "react-performance-optimization", category: "react",
    description: "React.memo, useMemo, useCallback, lazy loading, code splitting, profiler, virtualization e re-render optimization.",
    excerpt: "React veloce e ottimizzato", level: "ADVANCED" as const, duration: 420,
    technology: "React", coverImage: "/courses/react-perf.jpg",
    modules: 7, lessons: 32, enrolled: 654, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "65", title: "React Design Patterns Avanzati", slug: "react-design-patterns", category: "react",
    description: "Compound Components, Render Props, HOC, Provider Pattern, Custom Hooks Pattern e architettura componenti scalabile.",
    excerpt: "Pattern avanzati per React", level: "ADVANCED" as const, duration: 480,
    technology: "React", coverImage: "/courses/react-patterns.jpg",
    modules: 8, lessons: 36, enrolled: 543, rating: 4.8, featured: false, progress: 0,
  },
  {
    id: "66", title: "React con TypeScript Completo", slug: "react-typescript-completo", category: "react",
    description: "Props typing, generic components, discriminated unions, event typing, context typing e advanced patterns TS+React.",
    excerpt: "React + TypeScript al massimo", level: "INTERMEDIATE" as const, duration: 480,
    technology: "React", coverImage: "/courses/react-ts.jpg",
    modules: 8, lessons: 40, enrolled: 1234, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "67", title: "React Animation con Framer Motion", slug: "react-animation-framer-motion", category: "react",
    description: "Animazioni di entrata/uscita, layout animations, gesture, scroll-triggered animations, variants e orchestrazione.",
    excerpt: "Animazioni fluide in React", level: "INTERMEDIATE" as const, duration: 360,
    technology: "React", coverImage: "/courses/react-animation.jpg",
    modules: 6, lessons: 30, enrolled: 876, rating: 4.7, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 9. NEXT.JS (8 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "68", title: "Next.js Fondamentale", slug: "nextjs-fondamentale", category: "nextjs",
    description: "App Router, file-based routing, layout, loading, error, Server e Client Components. Il framework React per la produzione.",
    excerpt: "Il framework React per produzione", level: "BEGINNER" as const, duration: 600,
    technology: "Next.js", coverImage: "/courses/nextjs.jpg",
    modules: 10, lessons: 52, enrolled: 2134, rating: 4.9, featured: true, progress: 0,
  },
  {
    id: "69", title: "Next.js Server Components e Actions", slug: "nextjs-server-components-actions", category: "nextjs",
    description: "RSC in profondità, Server Actions, form mutations, revalidazione, streaming, Suspense e il modello mentale server-first.",
    excerpt: "Il paradigma server-first", level: "INTERMEDIATE" as const, duration: 480,
    technology: "Next.js", coverImage: "/courses/nextjs-rsc.jpg",
    modules: 8, lessons: 40, enrolled: 1345, rating: 4.8, featured: false, progress: 0,
  },
  {
    id: "70", title: "Next.js Autenticazione Completa", slug: "nextjs-autenticazione", category: "nextjs",
    description: "NextAuth.js v5, Credentials, OAuth (Google, GitHub), JWT, sessioni, middleware di protezione e ruoli utente.",
    excerpt: "Auth completa per Next.js", level: "INTERMEDIATE" as const, duration: 420,
    technology: "Next.js", coverImage: "/courses/nextjs-auth.jpg",
    modules: 7, lessons: 34, enrolled: 1123, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "71", title: "Next.js Database e Prisma", slug: "nextjs-database-prisma", category: "nextjs",
    description: "Prisma ORM, schema design, migrations, seeding, relazioni, query ottimizzate e pattern data access in Next.js.",
    excerpt: "Data layer con Prisma", level: "INTERMEDIATE" as const, duration: 480,
    technology: "Next.js", coverImage: "/courses/nextjs-prisma.jpg",
    modules: 8, lessons: 38, enrolled: 987, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "72", title: "Next.js E-commerce Completo", slug: "nextjs-ecommerce-completo", category: "nextjs",
    description: "Catalogo prodotti, carrello, checkout, pagamenti Stripe, dashboard admin, ordini e area utente. E-commerce production-ready.",
    excerpt: "E-commerce full-stack reale", level: "ADVANCED" as const, duration: 900,
    technology: "Next.js", coverImage: "/courses/nextjs-ecommerce.jpg",
    modules: 15, lessons: 72, enrolled: 876, rating: 4.9, featured: true, progress: 0,
  },
  {
    id: "73", title: "Next.js Blog e CMS Headless", slug: "nextjs-blog-cms-headless", category: "nextjs",
    description: "MDX, Contentlayer, Sanity, Strapi, ISR, generazione statica, feed RSS, sitemap e SEO per blog professionali.",
    excerpt: "Blog moderno con headless CMS", level: "INTERMEDIATE" as const, duration: 420,
    technology: "Next.js", coverImage: "/courses/nextjs-blog.jpg",
    modules: 7, lessons: 34, enrolled: 765, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "74", title: "Next.js SEO e Performance", slug: "nextjs-seo-performance", category: "nextjs",
    description: "Metadata API, generateMetadata, Open Graph, structured data, Image optimization, font loading e Core Web Vitals in Next.js.",
    excerpt: "SEO e velocità in Next.js", level: "ADVANCED" as const, duration: 420,
    technology: "Next.js", coverImage: "/courses/nextjs-seo.jpg",
    modules: 7, lessons: 32, enrolled: 654, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "75", title: "Next.js Full Stack con TypeScript", slug: "nextjs-fullstack-typescript", category: "nextjs",
    description: "Progetto completo: autenticazione, database, API, dashboard, ruoli, testing e deploy. L'approccio full-stack definitivo.",
    excerpt: "Full-stack definitivo con Next.js", level: "ADVANCED" as const, duration: 900,
    technology: "Next.js", coverImage: "/courses/nextjs-fullstack.jpg",
    modules: 15, lessons: 68, enrolled: 543, rating: 4.8, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 10. VUE.JS & ANGULAR (5 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "76", title: "Vue.js 3 Fondamentale", slug: "vuejs-3-fondamentale", category: "frontend-frameworks",
    description: "Template syntax, reattività, componenti, props, emits, slot, lifecycle hooks e Vue Router. Il framework progressivo per eccellenza.",
    excerpt: "Il framework progressivo", level: "BEGINNER" as const, duration: 540,
    technology: "Vue.js", coverImage: "/courses/vue.jpg",
    modules: 9, lessons: 48, enrolled: 1345, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "77", title: "Vue.js Composition API e Pinia", slug: "vuejs-composition-api-pinia", category: "frontend-frameworks",
    description: "Composition API, composables, Pinia store, TypeScript con Vue, VueUse e pattern avanzati dell'ecosistema Vue.",
    excerpt: "Vue.js moderno e scalabile", level: "INTERMEDIATE" as const, duration: 480,
    technology: "Vue.js", coverImage: "/courses/vue-composition.jpg",
    modules: 8, lessons: 38, enrolled: 876, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "78", title: "Nuxt.js 3 Fondamentale", slug: "nuxtjs-3-fondamentale", category: "frontend-frameworks",
    description: "File-based routing, auto-imports, server routes, composables, data fetching e rendering modes con Nuxt.js 3.",
    excerpt: "Next.js per Vue.js", level: "INTERMEDIATE" as const, duration: 480,
    technology: "Vue.js", coverImage: "/courses/nuxt.jpg",
    modules: 8, lessons: 40, enrolled: 654, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "79", title: "Angular Fondamentale", slug: "angular-fondamentale", category: "frontend-frameworks",
    description: "Components, modules, services, dependency injection, routing, forms, HTTP client e Angular CLI. Il framework enterprise.",
    excerpt: "Il framework enterprise", level: "BEGINNER" as const, duration: 720,
    technology: "Angular", coverImage: "/courses/angular.jpg",
    modules: 12, lessons: 58, enrolled: 987, rating: 4.5, featured: false, progress: 0,
  },
  {
    id: "80", title: "Angular Avanzato: RxJS e NgRx", slug: "angular-avanzato-rxjs-ngrx", category: "frontend-frameworks",
    description: "Observable, operators, Subject, BehaviorSubject, NgRx Store, Effects, Entity e state management reattivo con Angular.",
    excerpt: "Angular reattivo con RxJS", level: "ADVANCED" as const, duration: 540,
    technology: "Angular", coverImage: "/courses/angular-rxjs.jpg",
    modules: 9, lessons: 42, enrolled: 432, rating: 4.6, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 11. DATABASE (8 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "81", title: "SQL Fondamentale", slug: "sql-fondamentale", category: "database",
    description: "SELECT, INSERT, UPDATE, DELETE, JOIN, GROUP BY, HAVING, subquery e funzioni aggregate. Il linguaggio universale dei database.",
    excerpt: "Il linguaggio dei database", level: "BEGINNER" as const, duration: 480,
    technology: "PostgreSQL", coverImage: "/courses/sql.jpg",
    modules: 8, lessons: 44, enrolled: 2345, rating: 4.8, featured: true, progress: 0,
  },
  {
    id: "82", title: "PostgreSQL Completo", slug: "postgresql-completo", category: "database",
    description: "Installazione, configurazione, tipi avanzati, JSON, array, full-text search, trigger, funzioni e ottimizzazione performance.",
    excerpt: "Il database relazionale avanzato", level: "INTERMEDIATE" as const, duration: 540,
    technology: "PostgreSQL", coverImage: "/courses/postgresql.jpg",
    modules: 9, lessons: 46, enrolled: 1234, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "83", title: "MySQL Completo", slug: "mysql-completo", category: "database",
    description: "Installazione, CRUD, stored procedure, views, triggers, indici, replicazione e amministrazione MySQL.",
    excerpt: "Il database più diffuso al mondo", level: "INTERMEDIATE" as const, duration: 480,
    technology: "MySQL", coverImage: "/courses/mysql.jpg",
    modules: 8, lessons: 42, enrolled: 1567, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "84", title: "MongoDB Fondamentale", slug: "mongodb-fondamentale", category: "database",
    description: "Documenti, collezioni, CRUD, query, indici, aggregation pipeline e Mongoose ODM. Il database NoSQL più popolare.",
    excerpt: "NoSQL con MongoDB", level: "BEGINNER" as const, duration: 420,
    technology: "MongoDB", coverImage: "/courses/mongodb.jpg",
    modules: 7, lessons: 36, enrolled: 1345, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "85", title: "MongoDB Avanzato: Aggregation e Performance", slug: "mongodb-avanzato", category: "database",
    description: "Aggregation framework, $lookup, $unwind, $facet, sharding, replica set, indici composti e query plan optimization.",
    excerpt: "MongoDB per sistemi complessi", level: "ADVANCED" as const, duration: 480,
    technology: "MongoDB", coverImage: "/courses/mongodb-advanced.jpg",
    modules: 8, lessons: 36, enrolled: 543, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "86", title: "Prisma ORM Completo", slug: "prisma-orm-completo", category: "database",
    description: "Schema definition, migrations, relazioni, query builder, raw SQL, middleware, seeding e pattern Prisma per Next.js e Node.js.",
    excerpt: "L'ORM moderno per TypeScript", level: "INTERMEDIATE" as const, duration: 420,
    technology: "Prisma", coverImage: "/courses/prisma.jpg",
    modules: 7, lessons: 34, enrolled: 876, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "87", title: "Database Design e Modellazione", slug: "database-design-modellazione", category: "database",
    description: "ER diagram, normalizzazione (1NF-3NF), denormalizzazione strategica, relazioni, cardinalità e progettazione schema scalabile.",
    excerpt: "Progetta database corretti", level: "INTERMEDIATE" as const, duration: 360,
    technology: "PostgreSQL", coverImage: "/courses/db-design.jpg",
    modules: 6, lessons: 28, enrolled: 987, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "88", title: "Redis: Caching e Strutture Dati", slug: "redis-caching-strutture-dati", category: "database",
    description: "String, Hash, List, Set, Sorted Set, Pub/Sub, caching strategies, session store e rate limiting con Redis.",
    excerpt: "Caching e performance con Redis", level: "ADVANCED" as const, duration: 360,
    technology: "PostgreSQL", coverImage: "/courses/redis.jpg",
    modules: 6, lessons: 28, enrolled: 432, rating: 4.5, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 12. API & WEB SERVICES (6 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "89", title: "REST API Design e Best Practices", slug: "rest-api-design-best-practices", category: "api",
    description: "Principi REST, progettazione endpoint, status code, paginazione, filtering, sorting, HATEOAS e versioning professionale.",
    excerpt: "Progetta API che funzionano", level: "INTERMEDIATE" as const, duration: 420,
    technology: "Node.js", coverImage: "/courses/rest-design.jpg",
    modules: 7, lessons: 34, enrolled: 1567, rating: 4.8, featured: false, progress: 0,
  },
  {
    id: "90", title: "GraphQL Fondamentale", slug: "graphql-fondamentale", category: "api",
    description: "Schema, type system, query, mutation, subscription, resolver e Apollo Server. L'alternativa moderna a REST.",
    excerpt: "API flessibili con GraphQL", level: "INTERMEDIATE" as const, duration: 480,
    technology: "Node.js", coverImage: "/courses/graphql.jpg",
    modules: 8, lessons: 40, enrolled: 876, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "91", title: "GraphQL con Apollo e React", slug: "graphql-apollo-react", category: "api",
    description: "Apollo Client, useQuery, useMutation, caching, optimistic updates, pagination e subscriptions con React.",
    excerpt: "GraphQL full-stack con React", level: "ADVANCED" as const, duration: 480,
    technology: "React", coverImage: "/courses/graphql-react.jpg",
    modules: 8, lessons: 38, enrolled: 543, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "92", title: "API Authentication: JWT e OAuth 2.0", slug: "api-authentication-jwt-oauth", category: "api",
    description: "JSON Web Token, access/refresh token flow, OAuth 2.0 con Google, GitHub e Facebook, OpenID Connect e security best practices.",
    excerpt: "Autenticazione API professionale", level: "INTERMEDIATE" as const, duration: 420,
    technology: "Node.js", coverImage: "/courses/api-auth.jpg",
    modules: 7, lessons: 34, enrolled: 1234, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "93", title: "WebSocket e API Real-time", slug: "websocket-api-realtime", category: "api",
    description: "WebSocket protocol, Socket.io, Server-Sent Events, real-time notifications, chat e collaborative editing.",
    excerpt: "Comunicazione in tempo reale", level: "ADVANCED" as const, duration: 420,
    technology: "Node.js", coverImage: "/courses/websocket.jpg",
    modules: 7, lessons: 32, enrolled: 654, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "94", title: "API Documentation con Swagger", slug: "api-documentation-swagger", category: "api",
    description: "OpenAPI Specification, Swagger UI, Swagger Editor, annotazioni automatiche, testing interattivo e generazione client.",
    excerpt: "Documenta le tue API", level: "INTERMEDIATE" as const, duration: 240,
    technology: "Node.js", coverImage: "/courses/swagger.jpg",
    modules: 4, lessons: 20, enrolled: 543, rating: 4.4, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 13. GIT & GITHUB (5 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "95", title: "Git Fondamentale", slug: "git-fondamentale", category: "git",
    description: "Init, add, commit, push, pull, branch, merge, log e .gitignore. Version control dalla prima riga di comando.",
    excerpt: "Version control dalle basi", level: "BEGINNER" as const, duration: 360,
    technology: "Git", coverImage: "/courses/git.jpg",
    modules: 6, lessons: 30, enrolled: 2567, rating: 4.8, featured: true, progress: 0,
  },
  {
    id: "96", title: "Git Workflow e Branching Strategies", slug: "git-workflow-branching", category: "git",
    description: "Git Flow, GitHub Flow, trunk-based development, feature branch, release branch, hotfix e strategie per team.",
    excerpt: "Workflow Git per team", level: "INTERMEDIATE" as const, duration: 300,
    technology: "Git", coverImage: "/courses/git-workflow.jpg",
    modules: 5, lessons: 24, enrolled: 987, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "97", title: "GitHub Actions e CI/CD", slug: "github-actions-cicd", category: "git",
    description: "Workflow YAML, trigger, job, step, secrets, matrix build, deploy automatico, test automation e integrazione con Vercel.",
    excerpt: "Automazione con GitHub Actions", level: "INTERMEDIATE" as const, duration: 420,
    technology: "Git", coverImage: "/courses/github-actions.jpg",
    modules: 7, lessons: 34, enrolled: 1123, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "98", title: "Git Avanzato: Rebase, Cherry-pick e Bisect", slug: "git-avanzato-rebase", category: "git",
    description: "Interactive rebase, cherry-pick, stash, bisect, reflog, submodule, worktree e risoluzione conflitti complessi.",
    excerpt: "Git per power user", level: "ADVANCED" as const, duration: 360,
    technology: "Git", coverImage: "/courses/git-advanced.jpg",
    modules: 6, lessons: 28, enrolled: 543, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "99", title: "GitHub Collaboration e Open Source", slug: "github-collaboration-opensource", category: "git",
    description: "Fork, pull request, code review, issues, project boards, wiki, sponsoring e come contribuire a progetti open source.",
    excerpt: "Collabora su GitHub", level: "BEGINNER" as const, duration: 300,
    technology: "Git", coverImage: "/courses/github-collab.jpg",
    modules: 5, lessons: 24, enrolled: 1234, rating: 4.7, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 14. EXPRESS.JS (5 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "100", title: "Express.js Fondamentale", slug: "expressjs-fondamentale", category: "expressjs",
    description: "Installazione, routing base, middleware, template engine, static files e architettura MVC. Il framework backend più usato.",
    excerpt: "Il framework Node.js essenziale", level: "BEGINNER" as const, duration: 420,
    technology: "Express", coverImage: "/courses/express.jpg",
    modules: 7, lessons: 36, enrolled: 1876, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "101", title: "Express.js Middleware e Routing Avanzato", slug: "expressjs-middleware-routing", category: "expressjs",
    description: "Custom middleware, error handling, Router, route parameters, query string, body parsing e middleware di terze parti.",
    excerpt: "Middleware pattern in Express", level: "INTERMEDIATE" as const, duration: 360,
    technology: "Express", coverImage: "/courses/express-middleware.jpg",
    modules: 6, lessons: 28, enrolled: 987, rating: 4.5, featured: false, progress: 0,
  },
  {
    id: "102", title: "Express.js REST API Completa", slug: "expressjs-rest-api-completa", category: "expressjs",
    description: "CRUD, validazione con Joi/Zod, paginazione, filtering, sorting, upload file, rate limiting e logging professionale.",
    excerpt: "API REST production-ready", level: "INTERMEDIATE" as const, duration: 540,
    technology: "Express", coverImage: "/courses/express-api.jpg",
    modules: 9, lessons: 44, enrolled: 1345, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "103", title: "Express.js Authentication e Security", slug: "expressjs-authentication-security", category: "expressjs",
    description: "Passport.js, JWT, bcrypt, CORS, helmet, rate limiting, session management e protezione contro attacchi comuni.",
    excerpt: "Express.js sicuro e protetto", level: "ADVANCED" as const, duration: 420,
    technology: "Express", coverImage: "/courses/express-security.jpg",
    modules: 7, lessons: 34, enrolled: 654, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "104", title: "Express.js con TypeScript e Prisma", slug: "expressjs-typescript-prisma", category: "expressjs",
    description: "Setup Express+TS, Prisma ORM, type-safe routes, validation, testing e architettura clean per backend professionali.",
    excerpt: "Express moderno e type-safe", level: "ADVANCED" as const, duration: 480,
    technology: "Express", coverImage: "/courses/express-ts.jpg",
    modules: 8, lessons: 38, enrolled: 543, rating: 4.7, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 15. TAILWIND CSS (5 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "105", title: "Tailwind CSS Fondamentale", slug: "tailwindcss-fondamentale", category: "tailwindcss",
    description: "Utility classes, spacing, colors, typography, sizing, flexbox/grid utilities, hover/focus states e configurazione base.",
    excerpt: "CSS utility-first moderno", level: "BEGINNER" as const, duration: 420,
    technology: "Tailwind CSS", coverImage: "/courses/tailwind.jpg",
    modules: 7, lessons: 36, enrolled: 1987, rating: 4.8, featured: true, progress: 0,
  },
  {
    id: "106", title: "Tailwind CSS Component Design", slug: "tailwindcss-component-design", category: "tailwindcss",
    description: "Card, button, navbar, modal, dropdown, form, table e landing page. Costruisci un design system completo con Tailwind.",
    excerpt: "Componenti belli con Tailwind", level: "INTERMEDIATE" as const, duration: 480,
    technology: "Tailwind CSS", coverImage: "/courses/tailwind-components.jpg",
    modules: 8, lessons: 40, enrolled: 1234, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "107", title: "Tailwind CSS Responsive e Dark Mode", slug: "tailwindcss-responsive-darkmode", category: "tailwindcss",
    description: "Breakpoint responsive, dark mode manual e automatico, print styles, varianti personalizzate e design multi-tema.",
    excerpt: "Responsive e dark mode facili", level: "INTERMEDIATE" as const, duration: 300,
    technology: "Tailwind CSS", coverImage: "/courses/tailwind-responsive.jpg",
    modules: 5, lessons: 24, enrolled: 876, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "108", title: "Tailwind CSS con React e Next.js", slug: "tailwindcss-react-nextjs", category: "tailwindcss",
    description: "clsx, cva, tailwind-merge, Radix UI + Tailwind, shadcn/ui, animazioni e design system in progetti React/Next.js reali.",
    excerpt: "Tailwind nell'ecosistema React", level: "INTERMEDIATE" as const, duration: 420,
    technology: "Tailwind CSS", coverImage: "/courses/tailwind-react.jpg",
    modules: 7, lessons: 34, enrolled: 1123, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "109", title: "Tailwind CSS Plugin e Personalizzazione", slug: "tailwindcss-plugin-personalizzazione", category: "tailwindcss",
    description: "Configurazione avanzata, custom plugins, @apply, estensione del theme, content configuration e ottimizzazione build.",
    excerpt: "Personalizza Tailwind al massimo", level: "ADVANCED" as const, duration: 300,
    technology: "Tailwind CSS", coverImage: "/courses/tailwind-plugins.jpg",
    modules: 5, lessons: 22, enrolled: 432, rating: 4.5, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 16. DEVOPS & DEPLOYMENT (6 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "110", title: "Linux e Command Line per Developer", slug: "linux-command-line-developer", category: "devops",
    description: "File system Linux, permessi, processi, SSH, cron, systemd, scripting bash e amministrazione base di server.",
    excerpt: "Linux essenziale per sviluppatori", level: "BEGINNER" as const, duration: 420,
    technology: "Docker", coverImage: "/courses/linux.jpg",
    modules: 7, lessons: 36, enrolled: 1123, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "111", title: "Docker Fondamentale", slug: "docker-fondamentale", category: "devops",
    description: "Container, immagini, Dockerfile, volumes, networks, Docker Hub e containerizzazione di applicazioni web complete.",
    excerpt: "Containerizza le tue app", level: "INTERMEDIATE" as const, duration: 480,
    technology: "Docker", coverImage: "/courses/docker.jpg",
    modules: 8, lessons: 40, enrolled: 1345, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "112", title: "Docker Compose e Multi-Container", slug: "docker-compose-multi-container", category: "devops",
    description: "Docker Compose, orchestrazione servizi, database + app + cache, healthcheck, dipendenze e ambienti di sviluppo replicabili.",
    excerpt: "Orchestrazione con Docker Compose", level: "ADVANCED" as const, duration: 360,
    technology: "Docker", coverImage: "/courses/docker-compose.jpg",
    modules: 6, lessons: 28, enrolled: 654, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "113", title: "Vercel e Netlify: Deploy Moderno", slug: "vercel-netlify-deploy-moderno", category: "devops",
    description: "Deploy su Vercel e Netlify, environment variables, preview deployments, custom domain, analytics e monitoraggio.",
    excerpt: "Deploy in un click", level: "BEGINNER" as const, duration: 240,
    technology: "Next.js", coverImage: "/courses/vercel.jpg",
    modules: 4, lessons: 20, enrolled: 1876, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "114", title: "AWS per Sviluppatori Web", slug: "aws-sviluppatori-web", category: "devops",
    description: "EC2, S3, RDS, Lambda, CloudFront, Route53, IAM e architetture serverless. I servizi AWS essenziali per il web.",
    excerpt: "Cloud AWS per web developer", level: "ADVANCED" as const, duration: 600,
    technology: "Docker", coverImage: "/courses/aws.jpg",
    modules: 10, lessons: 48, enrolled: 765, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "115", title: "Nginx e Reverse Proxy", slug: "nginx-reverse-proxy", category: "devops",
    description: "Installazione, configurazione, virtual host, SSL/TLS, reverse proxy, load balancing, caching e ottimizzazione Nginx.",
    excerpt: "Server web con Nginx", level: "ADVANCED" as const, duration: 360,
    technology: "Docker", coverImage: "/courses/nginx.jpg",
    modules: 6, lessons: 28, enrolled: 432, rating: 4.5, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 17. SICUREZZA WEB (5 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "116", title: "Web Security Fondamentale", slug: "web-security-fondamentale", category: "sicurezza",
    description: "Principi di sicurezza, threat modeling, vulnerabilità comuni, OWASP basics, password sicure e mindset security-first.",
    excerpt: "Pensa alla sicurezza dal giorno 1", level: "BEGINNER" as const, duration: 360,
    technology: "JavaScript", coverImage: "/courses/security.jpg",
    modules: 6, lessons: 30, enrolled: 1234, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "117", title: "OWASP Top 10 in Pratica", slug: "owasp-top-10-pratica", category: "sicurezza",
    description: "Injection, Broken Auth, XSS, CSRF, SSRF, Security Misconfiguration e ogni voce OWASP con esempi pratici e fix.",
    excerpt: "Le 10 vulnerabilità più critiche", level: "INTERMEDIATE" as const, duration: 480,
    technology: "JavaScript", coverImage: "/courses/owasp.jpg",
    modules: 8, lessons: 40, enrolled: 876, rating: 4.8, featured: false, progress: 0,
  },
  {
    id: "118", title: "Autenticazione e Autorizzazione Patterns", slug: "auth-patterns-avanzati", category: "sicurezza",
    description: "Multi-factor auth, SSO, SAML, OIDC, RBAC, ABAC, session management avanzato e zero-trust architecture.",
    excerpt: "Pattern auth enterprise", level: "INTERMEDIATE" as const, duration: 420,
    technology: "Node.js", coverImage: "/courses/auth-patterns.jpg",
    modules: 7, lessons: 34, enrolled: 654, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "119", title: "HTTPS, CORS e Security Headers", slug: "https-cors-security-headers", category: "sicurezza",
    description: "SSL/TLS, certificati, CORS policy, CSP, HSTS, X-Frame-Options e configurazione HTTP headers per sicurezza massima.",
    excerpt: "Headers e protocolli sicuri", level: "INTERMEDIATE" as const, duration: 300,
    technology: "Node.js", coverImage: "/courses/https.jpg",
    modules: 5, lessons: 24, enrolled: 765, rating: 4.5, featured: false, progress: 0,
  },
  {
    id: "120", title: "Penetration Testing per Developer", slug: "penetration-testing-developer", category: "sicurezza",
    description: "Burp Suite, OWASP ZAP, test di vulnerabilità, fuzzing, SQL injection testing e security audit del proprio codice.",
    excerpt: "Testa la sicurezza del tuo codice", level: "ADVANCED" as const, duration: 480,
    technology: "JavaScript", coverImage: "/courses/pentest.jpg",
    modules: 8, lessons: 36, enrolled: 345, rating: 4.6, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 18. TESTING (5 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "121", title: "Testing Fondamentale per Sviluppatori", slug: "testing-fondamentale-sviluppatori", category: "testing",
    description: "Piramide dei test, unit test, integration test, mock, stub, spy, coverage e mindset test-driven. Inizia a testare oggi.",
    excerpt: "Perché e come testare il codice", level: "BEGINNER" as const, duration: 360,
    technology: "JavaScript", coverImage: "/courses/testing.jpg",
    modules: 6, lessons: 30, enrolled: 1345, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "122", title: "Jest e Vitest: Unit Testing", slug: "jest-vitest-unit-testing", category: "testing",
    description: "Setup, matchers, async testing, mocking, timer mock, snapshot testing, coverage report e CI integration con Jest e Vitest.",
    excerpt: "Unit testing con Jest e Vitest", level: "INTERMEDIATE" as const, duration: 420,
    technology: "JavaScript", coverImage: "/courses/jest.jpg",
    modules: 7, lessons: 34, enrolled: 987, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "123", title: "React Testing con Testing Library", slug: "react-testing-library-completo", category: "testing",
    description: "Render, screen, fireEvent, userEvent, waitFor, testing di hooks, context, routing e form. Test React che durano nel tempo.",
    excerpt: "Testa React con confidence", level: "INTERMEDIATE" as const, duration: 420,
    technology: "React", coverImage: "/courses/rtl.jpg",
    modules: 7, lessons: 34, enrolled: 765, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "124", title: "E2E Testing con Playwright", slug: "e2e-testing-playwright", category: "testing",
    description: "Setup Playwright, selettori, azioni, asserzioni, fixture, page object model, visual testing e parallel execution.",
    excerpt: "Test end-to-end moderni", level: "INTERMEDIATE" as const, duration: 420,
    technology: "JavaScript", coverImage: "/courses/playwright.jpg",
    modules: 7, lessons: 32, enrolled: 654, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "125", title: "TDD e BDD in JavaScript", slug: "tdd-bdd-javascript", category: "testing",
    description: "Test-Driven Development, red-green-refactor, Behavior-Driven Development, Cucumber, Given-When-Then e best practices.",
    excerpt: "Sviluppo guidato dai test", level: "ADVANCED" as const, duration: 420,
    technology: "JavaScript", coverImage: "/courses/tdd.jpg",
    modules: 7, lessons: 32, enrolled: 432, rating: 4.5, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 19. PERFORMANCE (4 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "126", title: "Web Performance Fondamentale", slug: "web-performance-fondamentale", category: "performance",
    description: "Critical rendering path, TTFB, LCP, FID, CLS, lazy loading, preload/prefetch e principi di ottimizzazione web.",
    excerpt: "Siti web veloci e reattivi", level: "BEGINNER" as const, duration: 360,
    technology: "JavaScript", coverImage: "/courses/performance.jpg",
    modules: 6, lessons: 30, enrolled: 1123, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "127", title: "Core Web Vitals e Lighthouse", slug: "core-web-vitals-lighthouse", category: "performance",
    description: "LCP, INP, CLS in dettaglio, Lighthouse audit, PageSpeed Insights, misurazione real-world e strategie di miglioramento.",
    excerpt: "Metriche che contano", level: "INTERMEDIATE" as const, duration: 360,
    technology: "JavaScript", coverImage: "/courses/web-vitals.jpg",
    modules: 6, lessons: 28, enrolled: 876, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "128", title: "Ottimizzazione Frontend Avanzata", slug: "ottimizzazione-frontend-avanzata", category: "performance",
    description: "Code splitting, tree shaking, bundle analysis, service worker, caching strategies, web worker e rendering optimization.",
    excerpt: "Frontend ultra-performante", level: "ADVANCED" as const, duration: 480,
    technology: "JavaScript", coverImage: "/courses/frontend-perf.jpg",
    modules: 8, lessons: 36, enrolled: 543, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "129", title: "Image Optimization e CDN", slug: "image-optimization-cdn", category: "performance",
    description: "WebP, AVIF, responsive images, srcset, lazy loading nativo, image CDN (Cloudinary, imgix) e placeholder blur.",
    excerpt: "Immagini ottimizzate e veloci", level: "INTERMEDIATE" as const, duration: 240,
    technology: "CSS", coverImage: "/courses/img-opt.jpg",
    modules: 4, lessons: 20, enrolled: 654, rating: 4.5, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 20. UI/UX DESIGN (5 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "130", title: "UI Design per Sviluppatori", slug: "ui-design-sviluppatori", category: "ui-ux",
    description: "Principi di design, gerarchia visiva, tipografia, colori, spaziatura, layout e composizione. Design senza essere designer.",
    excerpt: "Design essenziale per developer", level: "BEGINNER" as const, duration: 420,
    technology: "CSS", coverImage: "/courses/ui-design.jpg",
    modules: 7, lessons: 34, enrolled: 1234, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "131", title: "UX Research e User Testing", slug: "ux-research-user-testing", category: "ui-ux",
    description: "User persona, user journey, wireframing, usability testing, A/B testing, analytics e decisioni data-driven.",
    excerpt: "Capisci i tuoi utenti", level: "INTERMEDIATE" as const, duration: 360,
    technology: "CSS", coverImage: "/courses/ux-research.jpg",
    modules: 6, lessons: 28, enrolled: 654, rating: 4.5, featured: false, progress: 0,
  },
  {
    id: "132", title: "Design System Development", slug: "design-system-development", category: "ui-ux",
    description: "Token, componenti atomici, varianti, documentazione, Storybook, testing visivo e manutenzione di un design system.",
    excerpt: "Costruisci un design system", level: "ADVANCED" as const, duration: 540,
    technology: "React", coverImage: "/courses/design-system.jpg",
    modules: 9, lessons: 42, enrolled: 432, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "133", title: "Figma per Sviluppatori", slug: "figma-sviluppatori", category: "ui-ux",
    description: "Interfaccia Figma, componenti, auto-layout, varianti, design token, Dev Mode, handoff e collaborazione con designer.",
    excerpt: "Figma dalla prospettiva del dev", level: "BEGINNER" as const, duration: 300,
    technology: "CSS", coverImage: "/courses/figma.jpg",
    modules: 5, lessons: 24, enrolled: 987, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "134", title: "Accessibilità Web (WCAG) Completa", slug: "accessibilita-web-wcag", category: "ui-ux",
    description: "WCAG 2.1/2.2, ARIA, screen reader, keyboard navigation, color contrast, testing accessibilità e audit compliance.",
    excerpt: "Web accessibile a tutti", level: "INTERMEDIATE" as const, duration: 420,
    technology: "HTML", coverImage: "/courses/accessibility.jpg",
    modules: 7, lessons: 34, enrolled: 765, rating: 4.7, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 21. CMS & WORDPRESS (4 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "135", title: "WordPress Fondamentale", slug: "wordpress-fondamentale", category: "cms",
    description: "Installazione, configurazione, temi, plugin, pagine, post, categorie, menu e gestione media. WordPress da zero.",
    excerpt: "Il CMS più usato al mondo", level: "BEGINNER" as const, duration: 420,
    technology: "PHP", coverImage: "/courses/wordpress.jpg",
    modules: 7, lessons: 36, enrolled: 1567, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "136", title: "WordPress Theme Development", slug: "wordpress-theme-development", category: "cms",
    description: "Template hierarchy, template tags, custom post types, custom fields (ACF), Gutenberg blocks e tema da zero.",
    excerpt: "Crea temi WordPress custom", level: "INTERMEDIATE" as const, duration: 540,
    technology: "PHP", coverImage: "/courses/wp-themes.jpg",
    modules: 9, lessons: 44, enrolled: 876, rating: 4.5, featured: false, progress: 0,
  },
  {
    id: "137", title: "Headless CMS con Strapi e Next.js", slug: "headless-cms-strapi-nextjs", category: "cms",
    description: "Strapi setup, content types, REST/GraphQL API, integrazione con Next.js, ISR, webhooks e deploy full-stack.",
    excerpt: "CMS headless moderno", level: "INTERMEDIATE" as const, duration: 480,
    technology: "Next.js", coverImage: "/courses/headless-cms.jpg",
    modules: 8, lessons: 38, enrolled: 654, rating: 4.6, featured: false, progress: 0,
  },
  {
    id: "138", title: "WordPress e WooCommerce", slug: "wordpress-woocommerce", category: "cms",
    description: "WooCommerce setup, prodotti, varianti, carrello, checkout, pagamenti, spedizioni, coupon e personalizzazione completa.",
    excerpt: "E-commerce con WordPress", level: "ADVANCED" as const, duration: 540,
    technology: "PHP", coverImage: "/courses/woocommerce.jpg",
    modules: 9, lessons: 42, enrolled: 765, rating: 4.5, featured: false, progress: 0,
  },

  // ══════════════════════════════════════════════════════════════
  // 22. PROGETTI PRATICI (6 corsi)
  // ══════════════════════════════════════════════════════════════
  {
    id: "139", title: "Progetto: Portfolio Developer Professionale", slug: "progetto-portfolio-professionale", category: "progetti",
    description: "Costruisci il tuo portfolio da sviluppatore con Next.js, animazioni, dark mode, blog e sezione progetti. Pronto per il mercato del lavoro.",
    excerpt: "Il portfolio che ti fa assumere", level: "BEGINNER" as const, duration: 480,
    technology: "Next.js", coverImage: "/courses/project-portfolio.jpg",
    modules: 8, lessons: 40, enrolled: 2345, rating: 4.8, featured: true, progress: 0,
  },
  {
    id: "140", title: "Progetto: E-commerce Full Stack", slug: "progetto-ecommerce-fullstack", category: "progetti",
    description: "Catalogo, filtri, carrello, wishlist, checkout con Stripe, area utente, admin dashboard e notifiche email. Progetto completo.",
    excerpt: "E-commerce da zero a deploy", level: "ADVANCED" as const, duration: 1200,
    technology: "Next.js", coverImage: "/courses/project-ecommerce.jpg",
    modules: 20, lessons: 96, enrolled: 1234, rating: 4.9, featured: true, progress: 0,
  },
  {
    id: "141", title: "Progetto: Dashboard Analitica", slug: "progetto-dashboard-analitica", category: "progetti",
    description: "Dashboard con grafici interattivi, tabelle dinamiche, filtri avanzati, export dati, notifiche e real-time updates.",
    excerpt: "Dashboard dati professionale", level: "INTERMEDIATE" as const, duration: 600,
    technology: "React", coverImage: "/courses/project-dashboard.jpg",
    modules: 10, lessons: 48, enrolled: 876, rating: 4.7, featured: false, progress: 0,
  },
  {
    id: "142", title: "Progetto: Social Network MVP", slug: "progetto-social-network-mvp", category: "progetti",
    description: "Registrazione, profili, post, commenti, like, follow, feed, notifiche e messaggistica. Un social network completo.",
    excerpt: "Costruisci il tuo social network", level: "ADVANCED" as const, duration: 900,
    technology: "Next.js", coverImage: "/courses/project-social.jpg",
    modules: 15, lessons: 72, enrolled: 654, rating: 4.8, featured: false, progress: 0,
  },
  {
    id: "143", title: "Progetto: SaaS Starter Kit", slug: "progetto-saas-starter-kit", category: "progetti",
    description: "Auth, billing con Stripe, multi-tenancy, dashboard, onboarding, email transazionali e admin panel. Template SaaS completo.",
    excerpt: "Il template SaaS definitivo", level: "ADVANCED" as const, duration: 1080,
    technology: "Next.js", coverImage: "/courses/project-saas.jpg",
    modules: 18, lessons: 84, enrolled: 543, rating: 4.9, featured: false, progress: 0,
  },
  {
    id: "144", title: "Progetto: Blog Platform con CMS", slug: "progetto-blog-platform-cms", category: "progetti",
    description: "Editor WYSIWYG, categorie, tag, commenti, SEO, RSS feed, newsletter integration e analytics. Blog professionale full-stack.",
    excerpt: "Blog platform da zero", level: "INTERMEDIATE" as const, duration: 600,
    technology: "Next.js", coverImage: "/courses/project-blog.jpg",
    modules: 10, lessons: 48, enrolled: 987, rating: 4.7, featured: false, progress: 0,
  },
] as const;
