// ─── Project Details Data ─── Dettagli unici per tutti i 32 progetti ───

export interface ProjectStep {
  title: string;
  description: string;
}

export interface ProjectDetail {
  overview: string;
  learningGoals: string[];
  prerequisites: string[];
  steps: ProjectStep[];
  resources: { title: string; url: string }[];
}

export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  // ══════════════════════════════════════════════════════
  // BEGINNER (8)
  // ══════════════════════════════════════════════════════

  "landing-page-moderna": {
    overview:
      "In questo progetto creerai una landing page moderna e responsive da zero. Imparerai a strutturare layout complessi con CSS Grid e Flexbox, aggiungere animazioni fluide e ottimizzare per tutti i dispositivi.",
    learningGoals: [
      "Strutturare HTML semantico per una landing page",
      "Usare CSS Grid e Flexbox per layout complessi",
      "Implementare animazioni CSS e transizioni",
      "Rendere il design responsive per mobile, tablet e desktop",
      "Ottimizzare le performance con lazy loading",
    ],
    prerequisites: ["HTML base", "CSS Flexbox e Grid", "JavaScript fondamentale"],
    steps: [
      { title: "Setup del progetto", description: "Crea la struttura base con HTML5, configura il CSS reset e prepara gli asset." },
      { title: "Hero Section", description: "Implementa la hero section con titolo, sottotitolo, CTA e immagine/illustrazione." },
      { title: "Features Grid", description: "Crea una griglia di feature cards responsive con icone e descrizioni." },
      { title: "Testimonials Slider", description: "Implementa un carosello di testimonianze con navigazione." },
      { title: "Pricing Section", description: "Crea la sezione prezzi con cards comparativi e toggle mensile/annuale." },
      { title: "Footer & CTA finale", description: "Aggiungi il footer con link, newsletter form e CTA finale." },
      { title: "Animazioni & Polish", description: "Aggiungi scroll animations, hover effects e micro-interazioni." },
      { title: "Responsive & Deploy", description: "Testa su tutti i dispositivi e pubblica il progetto." },
    ],
    resources: [
      { title: "MDN: CSS Grid Layout", url: "https://developer.mozilla.org/docs/Web/CSS/CSS_Grid_Layout" },
      { title: "CSS Tricks: Flexbox Guide", url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/" },
      { title: "Web.dev: Responsive Design", url: "https://web.dev/responsive-web-design-basics/" },
    ],
  },

  "portfolio-personale": {
    overview:
      "Progetta e sviluppa il tuo portfolio personale da developer. Un progetto che potrai effettivamente usare per presentarti nel mercato del lavoro, con sezioni interattive e un design pulito.",
    learningGoals: [
      "Progettare un layout professionale e moderno",
      "Implementare smooth scrolling e navigazione",
      "Creare una sezione progetti con filtri",
      "Integrare un form di contatto funzionante",
      "Ottimizzare per SEO e accessibilità",
    ],
    prerequisites: ["HTML/CSS intermedio", "JavaScript base", "Responsive design"],
    steps: [
      { title: "Wireframe e design", description: "Pianifica la struttura del portfolio e definisci il design system." },
      { title: "Header e navigazione", description: "Crea il menu di navigazione con scroll-spy e mobile hamburger." },
      { title: "Sezione About", description: "Implementa la sezione di presentazione personale con skills." },
      { title: "Griglia Progetti", description: "Crea la galleria progetti con filtri per tecnologia e modal di dettaglio." },
      { title: "Form di Contatto", description: "Implementa il form con validazione client-side e invio." },
      { title: "Animazioni e transizioni", description: "Aggiungi reveal animations e micro-interazioni." },
    ],
    resources: [
      { title: "Dribbble: Portfolio Inspiration", url: "https://dribbble.com/tags/developer_portfolio" },
      { title: "FormSubmit: Free Form Backend", url: "https://formsubmit.co/" },
    ],
  },

  "quiz-app": {
    overview:
      "Costruisci una quiz app interattiva completa con timer, punteggio in tempo reale, domande randomiche e una schermata risultati con animazioni. Il progetto ti insegnerà a gestire lo stato dell'applicazione e le interazioni utente.",
    learningGoals: [
      "Gestire stato complesso con JavaScript vanilla",
      "Implementare timer e countdown",
      "Gestire eventi DOM e interazioni utente",
      "Creare animazioni con CSS transitions",
      "Struttura dati per domande e risposte randomiche",
    ],
    prerequisites: ["HTML/CSS base", "JavaScript DOM manipulation", "Array methods"],
    steps: [
      { title: "Struttura HTML", description: "Crea la struttura delle schermate: start, quiz, risultati." },
      { title: "Database domande", description: "Crea un array di domande con opzioni, risposta corretta e categorie." },
      { title: "Logica di gioco", description: "Implementa la selezione domande, verifica risposte e calcolo punteggio." },
      { title: "Timer e countdown", description: "Aggiungi un timer per ogni domanda con barra visuale." },
      { title: "Schermata risultati", description: "Mostra il punteggio finale con animazioni e possibilità di ripetere." },
      { title: "Animazioni e suoni", description: "Aggiungi effetti visivi per risposte corrette/errate e transizioni." },
      { title: "Persistenza punteggi", description: "Salva i migliori punteggi in localStorage con classifica." },
    ],
    resources: [
      { title: "MDN: setInterval / setTimeout", url: "https://developer.mozilla.org/docs/Web/API/setInterval" },
      { title: "JavaScript.info: DOM Events", url: "https://javascript.info/events" },
    ],
  },

  "calcolatrice-scientifica": {
    overview:
      "Crea una calcolatrice completa con operazioni base e avanzate: trigonometria, logaritmi, potenze. Include cronologia calcoli, cambio tema scuro/chiaro e layout responsive.",
    learningGoals: [
      "Gestire input utente e parsing di espressioni",
      "Implementare operazioni matematiche avanzate",
      "Creare un layout a griglia per i pulsanti",
      "Gestire temi dark/light con CSS variables",
      "Salvare cronologia con localStorage",
    ],
    prerequisites: ["HTML/CSS base", "JavaScript fondamentale", "Concetti Math"],
    steps: [
      { title: "Layout calcolatrice", description: "Crea il display e la griglia pulsanti con CSS Grid." },
      { title: "Operazioni base", description: "Implementa addizione, sottrazione, moltiplicazione e divisione." },
      { title: "Operazioni avanzate", description: "Aggiungi trigonometria, logaritmi, radici e potenze." },
      { title: "Cronologia calcoli", description: "Salva le operazioni e mostra una sidebar con la cronologia." },
      { title: "Tema scuro/chiaro", description: "Implementa il toggle tema con CSS custom properties." },
      { title: "Keyboard support", description: "Aggiungi il supporto per input da tastiera." },
    ],
    resources: [
      { title: "MDN: Math Object", url: "https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Math" },
      { title: "CSS Tricks: CSS Custom Properties", url: "https://css-tricks.com/a-complete-guide-to-custom-properties/" },
    ],
  },

  "weather-app": {
    overview:
      "App meteo che usa l'API OpenWeatherMap per mostrare condizioni attuali e previsioni a 5 giorni. Include geolocalizzazione, ricerca città, animazioni climatiche e salvataggio preferiti.",
    learningGoals: [
      "Consumare API REST con fetch/async-await",
      "Usare la Geolocation API del browser",
      "Gestire dati JSON complessi",
      "Creare animazioni basate sui dati meteo",
      "Gestire errori e loading states",
    ],
    prerequisites: ["JavaScript base", "Fetch API", "Async/Await"],
    steps: [
      { title: "Setup e API key", description: "Registrati a OpenWeatherMap e configura le chiamate API." },
      { title: "Ricerca città", description: "Implementa la barra di ricerca con autocompletamento." },
      { title: "Dati meteo attuali", description: "Mostra temperatura, umidità, vento e condizioni attuali." },
      { title: "Previsioni 5 giorni", description: "Aggiungi le previsioni con grafici semplificati." },
      { title: "Geolocalizzazione", description: "Rileva la posizione dell'utente e mostra il meteo locale." },
      { title: "Animazioni clima", description: "Aggiungi icone animate e sfondo dinamico in base al meteo." },
      { title: "Città preferite", description: "Salva le città preferite e permetti il cambio rapido." },
    ],
    resources: [
      { title: "OpenWeatherMap API", url: "https://openweathermap.org/api" },
      { title: "MDN: Geolocation API", url: "https://developer.mozilla.org/docs/Web/API/Geolocation_API" },
    ],
  },

  "recipe-finder": {
    overview:
      "Cerca ricette da un'API pubblica, filtra per ingredienti, salva le preferite e crea la tua lista della spesa. Un progetto pratico per capire come consumare API esterne e gestire stati.",
    learningGoals: [
      "Integrare API esterne per ricerche",
      "Implementare filtri multipli e ricerca",
      "Gestire lo stato con localStorage",
      "Creare un'interfaccia card-based responsive",
      "Mostrare dettagli in modal/pagina dedicata",
    ],
    prerequisites: ["JavaScript base", "HTML/CSS", "Fetch API"],
    steps: [
      { title: "Setup e API", description: "Scegli un'API (es. TheMealDB) e configura le chiamate." },
      { title: "Barra di ricerca", description: "Implementa la ricerca per nome ricetta e ingredienti." },
      { title: "Griglia risultati", description: "Mostra le ricette in cards con immagine, titolo e categoria." },
      { title: "Dettaglio ricetta", description: "Crea la vista dettagliata con ingredienti, istruzioni e video." },
      { title: "Preferiti", description: "Aggiungi il sistema preferiti con icona cuore e pagina dedicata." },
      { title: "Lista della spesa", description: "Permetti di aggiungere ingredienti a una lista della spesa." },
    ],
    resources: [
      { title: "TheMealDB API", url: "https://www.themealdb.com/api.php" },
      { title: "MDN: Web Storage API", url: "https://developer.mozilla.org/docs/Web/API/Web_Storage_API" },
    ],
  },

  "css-art-gallery": {
    overview:
      "Una galleria di immagini responsive con CSS Grid, lightbox CSS-only, transizioni animate e filtri per categoria. Il progetto perfetto per padroneggiare CSS avanzato senza JavaScript.",
    learningGoals: [
      "Padroneggiare CSS Grid per layout complessi",
      "Creare un lightbox CSS-only con :target",
      "Implementare transizioni e animazioni elaborate",
      "Usare CSS filters per effetti sulle immagini",
      "Layout masonry con CSS columns",
    ],
    prerequisites: ["HTML base", "CSS intermedio", "Selettori CSS"],
    steps: [
      { title: "Struttura galleria", description: "Crea il markup HTML con immagini, alt text e metadati." },
      { title: "Grid layout", description: "Implementa il layout a griglia responsive con CSS Grid." },
      { title: "Hover effects", description: "Aggiungi overlay, zoom e testi su hover con transizioni fluide." },
      { title: "Lightbox CSS-only", description: "Crea il lightbox usando :target pseudo-class senza JS." },
      { title: "Filtri categoria", description: "Implementa filtri con CSS :checked e label associate." },
      { title: "Layout masonry", description: "Crea un layout masonry alternativo con CSS columns." },
    ],
    resources: [
      { title: "CSS Tricks: CSS Grid", url: "https://css-tricks.com/snippets/css/complete-guide-grid/" },
      { title: "MDN: CSS Filters", url: "https://developer.mozilla.org/docs/Web/CSS/filter" },
    ],
  },

  "form-multi-step": {
    overview:
      "Un form di registrazione multi-step con barra di progresso, validazione in tempo reale, animazioni tra step e riepilogo finale. Imparerai a gestire form complessi in modo strutturato.",
    learningGoals: [
      "Gestire form multi-step con stato",
      "Implementare validazione real-time",
      "Creare progress bar animata",
      "Gestire transizioni tra step",
      "Raccogliere e mostrare un riepilogo dati",
    ],
    prerequisites: ["HTML forms", "CSS transitions", "JavaScript eventi"],
    steps: [
      { title: "Struttura form", description: "Crea i diversi step del form: dati personali, indirizzo, preferenze." },
      { title: "Progress bar", description: "Implementa la barra di progresso che indica lo step corrente." },
      { title: "Navigazione step", description: "Aggiungi logica avanti/indietro con animazioni di transizione." },
      { title: "Validazione real-time", description: "Valida ogni campo in tempo reale con messaggi di errore." },
      { title: "Riepilogo finale", description: "Mostra un riepilogo di tutti i dati inseriti prima dell'invio." },
      { title: "Submit e conferma", description: "Gestisci l'invio con feedback visivo e conferma animata." },
    ],
    resources: [
      { title: "MDN: Form Validation", url: "https://developer.mozilla.org/docs/Learn/Forms/Form_validation" },
      { title: "Web.dev: Best Practices for Forms", url: "https://web.dev/learn/forms/" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // INTERMEDIATE (14)
  // ══════════════════════════════════════════════════════

  "blog-cms": {
    overview:
      "Un blog completo con Next.js e MDX. Gestione contenuti via file markdown, syntax highlighting, pagine statiche generate automaticamente, sitemap, RSS feed e SEO ottimizzato.",
    learningGoals: [
      "Configurare Next.js con MDX per contenuti",
      "Generare pagine statiche con getStaticProps",
      "Implementare syntax highlighting per code blocks",
      "Ottimizzare per SEO con meta tags dinamici",
      "Creare sitemap e RSS feed automatici",
    ],
    prerequisites: ["React base", "Next.js fondamentale", "Markdown"],
    steps: [
      { title: "Setup Next.js + MDX", description: "Configura il progetto con next-mdx-remote e tailwind." },
      { title: "Struttura contenuti", description: "Crea la cartella posts con frontmatter e contenuti MDX." },
      { title: "Lista articoli", description: "Implementa la homepage con grid di post, search e filtri tag." },
      { title: "Pagina articolo", description: "Renderizza MDX con componenti custom, table of contents e reading time." },
      { title: "Syntax highlighting", description: "Aggiungi highlighting per code blocks con rehype-prism." },
      { title: "SEO e meta tags", description: "Configura Open Graph, Twitter cards e meta tags dinamici." },
      { title: "Sitemap e RSS", description: "Genera automaticamente sitemap.xml e feed RSS." },
      { title: "Deploy su Vercel", description: "Configura CI/CD e pubblica il blog su Vercel." },
    ],
    resources: [
      { title: "Next.js: Static Generation", url: "https://nextjs.org/docs/basic-features/pages" },
      { title: "MDX: Getting Started", url: "https://mdxjs.com/docs/getting-started/" },
      { title: "Vercel: Deploy Next.js", url: "https://vercel.com/docs/frameworks/nextjs" },
    ],
  },

  "dashboard-admin": {
    overview:
      "Dashboard amministrativa con grafici interattivi via Recharts, tabelle con sorting/filtering/pagination, dark mode, sidebar collapsabile e statistiche aggregate in tempo reale.",
    learningGoals: [
      "Creare grafici interattivi con Recharts",
      "Implementare tabelle con sort, filter e pagination",
      "Gestire tema dark/light in React",
      "Creare layout con sidebar collapsabile",
      "Aggregare e visualizzare dati statistici",
    ],
    prerequisites: ["React intermedio", "Tailwind CSS", "State management base"],
    steps: [
      { title: "Layout e sidebar", description: "Crea il layout principale con sidebar collapsabile e header." },
      { title: "Stat cards", description: "Implementa le card con KPI e indicatori trend (up/down)." },
      { title: "Grafici principali", description: "Aggiungi line chart, bar chart e area chart con Recharts." },
      { title: "Tabella dati", description: "Crea una tabella con sorting, filtering e ricerca." },
      { title: "Pagination", description: "Implementa la paginazione con numero di risultati configurabile." },
      { title: "Dark mode", description: "Aggiungi toggle dark/light mode con persistenza." },
      { title: "Responsive design", description: "Adatta il dashboard per tablet e mobile." },
    ],
    resources: [
      { title: "Recharts: Documentation", url: "https://recharts.org/en-US/" },
      { title: "Tailwind CSS: Dark Mode", url: "https://tailwindcss.com/docs/dark-mode" },
    ],
  },

  "task-manager": {
    overview:
      "App per gestire task con drag & drop tra colonne (Todo, In Progress, Done), autenticazione utente, label colorate, priorità e notifiche. Un mini Trello funzionante.",
    learningGoals: [
      "Implementare drag & drop con dnd-kit o react-beautiful-dnd",
      "Gestire CRUD completo con API REST",
      "Autenticazione utente con JWT",
      "Gestire stato con context o zustand",
      "Creare un layout kanban responsivo",
    ],
    prerequisites: ["React intermedio", "Node.js base", "MongoDB base"],
    steps: [
      { title: "Setup frontend e backend", description: "Configura React, Node.js con Express e connessione MongoDB." },
      { title: "Modelli dati", description: "Definisci gli schema per User, Board, Column e Task." },
      { title: "API CRUD", description: "Implementa le API per creare, leggere, aggiornare e eliminare task." },
      { title: "Board Kanban", description: "Crea il layout a colonne con le card task." },
      { title: "Drag & Drop", description: "Implementa il trascinamento tra colonne con riordino." },
      { title: "Autenticazione", description: "Aggiungi login, registrazione e protezione route." },
      { title: "Label e priorità", description: "Aggiungi label colorate, livelli di priorità e assegnazioni." },
    ],
    resources: [
      { title: "dnd-kit: Documentation", url: "https://dndkit.com/" },
      { title: "MongoDB: Node.js Driver", url: "https://www.mongodb.com/docs/drivers/node/current/" },
    ],
  },

  "rest-api": {
    overview:
      "API RESTful professionale con Express.js: autenticazione JWT, CRUD completo, validazione con Joi/Zod, rate limiting, error handling strutturato e documentazione Swagger.",
    learningGoals: [
      "Progettare API REST seguendo le best practices",
      "Implementare autenticazione e autorizzazione JWT",
      "Validare input con librerie dedicate",
      "Proteggere le API con rate limiting e CORS",
      "Documentare con Swagger/OpenAPI",
    ],
    prerequisites: ["Node.js base", "Express base", "SQL fondamentale"],
    steps: [
      { title: "Setup Express + PostgreSQL", description: "Configura il progetto con TypeScript, Prisma e variabili environment." },
      { title: "Modelli e migrazioni", description: "Definisci i modelli Prisma e genera le migrazioni database." },
      { title: "CRUD endpoints", description: "Implementa GET, POST, PUT, DELETE con query parameters." },
      { title: "Autenticazione JWT", description: "Aggiungi registrazione, login e middleware di protezione." },
      { title: "Validazione e error handling", description: "Valida tutti gli input e crea un error handler globale." },
      { title: "Rate limiting e sicurezza", description: "Aggiungi rate limiter, helmet, CORS e sanitizzazione input." },
      { title: "Documentazione Swagger", description: "Genera la documentazione interattiva con OpenAPI." },
      { title: "Testing", description: "Scrivi test unitari e di integrazione con Jest e Supertest." },
    ],
    resources: [
      { title: "Express.js: Guide", url: "https://expressjs.com/en/guide/routing.html" },
      { title: "Swagger: OpenAPI Spec", url: "https://swagger.io/specification/" },
      { title: "Prisma: Quick Start", url: "https://www.prisma.io/docs/getting-started" },
    ],
  },

  "social-feed": {
    overview:
      "Feed social completo con post (testo + immagini), sistema like e commenti, profili utente, follow/unfollow e infinite scroll per caricare più contenuti.",
    learningGoals: [
      "Creare un sistema di post con contenuti multimediali",
      "Implementare like, commenti e risposte",
      "Gestire relazioni follow/follower",
      "Implementare infinite scroll con IntersectionObserver",
      "Ottimizzare query e caricamento immagini",
    ],
    prerequisites: ["React intermedio", "Node.js", "Database relazionale"],
    steps: [
      { title: "Setup e database", description: "Configura il progetto full-stack con schema User, Post, Comment e Like." },
      { title: "Autenticazione", description: "Implementa registrazione, login e gestione sessioni." },
      { title: "Creazione post", description: "Form per creare post con testo, immagini e emoji." },
      { title: "Feed e infinite scroll", description: "Mostra il feed personalizzato con caricamento progressivo." },
      { title: "Like e commenti", description: "Implementa il sistema di reazioni e commenti con conteggi." },
      { title: "Profili utente", description: "Crea pagine profilo con bio, avatar e griglia post." },
      { title: "Follow system", description: "Aggiungi follow/unfollow e feed basato sui following." },
    ],
    resources: [
      { title: "MDN: IntersectionObserver", url: "https://developer.mozilla.org/docs/Web/API/IntersectionObserver" },
      { title: "React Query: Infinite Queries", url: "https://tanstack.com/query/latest/docs/react/guides/infinite-queries" },
    ],
  },

  "ecommerce-frontend": {
    overview:
      "Frontend e-commerce completo: catalogo prodotti con filtri avanzati, carrello persistente, wishlist, checkout multi-step e gestione dello stato con Zustand.",
    learningGoals: [
      "Creare un catalogo prodotti con filtri e ordinamento",
      "Gestire il carrello con Zustand e persistenza",
      "Implementare un checkout multi-step",
      "Creare un sistema di wishlist",
      "Ottimizzare performance con lazy loading",
    ],
    prerequisites: ["React intermedio", "Tailwind CSS", "State management"],
    steps: [
      { title: "Setup e data layer", description: "Configura il progetto e crea i dati mock dei prodotti." },
      { title: "Catalogo prodotti", description: "Implementa la griglia prodotti con card, immagini e prezzi." },
      { title: "Filtri e ricerca", description: "Aggiungi filtri per categoria, prezzo, rating e ricerca testuale." },
      { title: "Pagina dettaglio", description: "Crea la pagina prodotto con gallery, varianti e reviews." },
      { title: "Carrello", description: "Implementa carrello con add/remove, quantità e totale." },
      { title: "Wishlist", description: "Aggiungi il sistema preferiti con persistenza localStorage." },
      { title: "Checkout", description: "Crea il flusso checkout: indirizzo, spedizione, pagamento, conferma." },
    ],
    resources: [
      { title: "Zustand: Documentation", url: "https://docs.pmnd.rs/zustand/getting-started/introduction" },
      { title: "Fake Store API", url: "https://fakestoreapi.com/" },
    ],
  },

  "url-shortener": {
    overview:
      "Servizio per accorciare URL con analytics dettagliati: conteggio click, referrer, geolocalizzazione, QR code generato automaticamente e dashboard statistiche.",
    learningGoals: [
      "Progettare un servizio di shortening URL",
      "Implementare redirect con tracking",
      "Generare QR code programmaticamente",
      "Creare dashboard analytics con grafici",
      "Gestire concorrenza e rate limiting",
    ],
    prerequisites: ["Node.js intermedio", "Express", "MongoDB"],
    steps: [
      { title: "Setup progetto", description: "Configura Express, MongoDB e struttura MVC." },
      { title: "Shortening logic", description: "Implementa la generazione di codici brevi univoci e redirect." },
      { title: "API REST", description: "Crea gli endpoint per creare, leggere e eliminare short URL." },
      { title: "Tracking click", description: "Registra ogni click con timestamp, IP, user agent e referrer." },
      { title: "QR Code", description: "Genera QR code per ogni URL abbreviato con libreria qrcode." },
      { title: "Dashboard analytics", description: "Crea la pagina con grafici click nel tempo e statistiche." },
    ],
    resources: [
      { title: "npm: nanoid", url: "https://github.com/ai/nanoid" },
      { title: "npm: qrcode", url: "https://www.npmjs.com/package/qrcode" },
    ],
  },

  "markdown-editor": {
    overview:
      "Editor markdown con preview live side-by-side, syntax highlighting, toolbar per formattazione rapida, export PDF/HTML e salvataggio automatico nel browser.",
    learningGoals: [
      "Parsare Markdown in HTML con marked/remark",
      "Implementare syntax highlighting con Prism.js",
      "Creare una toolbar di formattazione",
      "Implementare split view con resize",
      "Esportare contenuti in PDF e HTML",
    ],
    prerequisites: ["React intermedio", "TypeScript base", "Regex base"],
    steps: [
      { title: "Setup e layout", description: "Configura l'editor con split pane: textarea e preview." },
      { title: "Parsing Markdown", description: "Integra marked o remark per convertire MD in HTML." },
      { title: "Syntax highlighting", description: "Aggiungi highlighting per code blocks nel preview." },
      { title: "Toolbar", description: "Crea la toolbar con pulsanti per bold, italic, link, immagini, ecc." },
      { title: "Auto-save", description: "Implementa il salvataggio automatico con debounce in localStorage." },
      { title: "Export PDF/HTML", description: "Aggiungi l'esportazione del documento in PDF e HTML." },
      { title: "File management", description: "Gestisci più documenti con lista, rinomina e eliminazione." },
    ],
    resources: [
      { title: "marked: Documentation", url: "https://marked.js.org/" },
      { title: "Prism.js: Syntax Highlighting", url: "https://prismjs.com/" },
    ],
  },

  "laravel-crud": {
    overview:
      "App CRUD completa con Laravel: Eloquent ORM, Blade templates, autenticazione con Laravel Breeze, upload file, validazione server-side e middleware personalizzati.",
    learningGoals: [
      "Comprendere il pattern MVC di Laravel",
      "Usare Eloquent ORM per operazioni database",
      "Creare viste con Blade templating",
      "Implementare autenticazione con Laravel Breeze",
      "Gestire upload file con validation",
    ],
    prerequisites: ["PHP base", "SQL fondamentale", "MVC concetti"],
    steps: [
      { title: "Setup Laravel", description: "Installa Laravel, configura il database MySQL e l'environment." },
      { title: "Modelli e migrazioni", description: "Crea modelli Eloquent e migrazioni per le entità." },
      { title: "Controller e routes", description: "Implementa i controller con i metodi CRUD e le route resource." },
      { title: "Blade views", description: "Crea le viste con layout, componenti e form." },
      { title: "Validazione", description: "Aggiungi Form Requests con regole di validazione." },
      { title: "Autenticazione", description: "Integra Laravel Breeze per login, registrazione e password reset." },
      { title: "Upload file", description: "Implementa upload immagini con validazione e storage." },
    ],
    resources: [
      { title: "Laravel: Documentation", url: "https://laravel.com/docs" },
      { title: "Laravel: Eloquent ORM", url: "https://laravel.com/docs/eloquent" },
    ],
  },

  "vue-todo-app": {
    overview:
      "Todo app avanzata con Vue 3 Composition API e Pinia per lo state management. Include filtri, drag & drop per riordinamento, sottotask, date di scadenza e persistenza locale.",
    learningGoals: [
      "Padroneggiare Vue 3 Composition API",
      "Gestire stato globale con Pinia",
      "Implementare drag & drop per riordinamento",
      "Creare composables riutilizzabili",
      "Persistere dati con localStorage",
    ],
    prerequisites: ["JavaScript intermedio", "Vue.js base", "CSS/Tailwind"],
    steps: [
      { title: "Setup Vue + Pinia", description: "Configura il progetto con Vite, Vue 3, Pinia e Tailwind." },
      { title: "Store Pinia", description: "Crea lo store per gestire tutti, filtri e preferenze." },
      { title: "CRUD Todo", description: "Implementa creazione, modifica, completamento e eliminazione." },
      { title: "Filtri e categorie", description: "Aggiungi filtri per stato, data di scadenza e categoria." },
      { title: "Drag & Drop", description: "Implementa il riordinamento dei todo con vuedraggable." },
      { title: "Persistenza", description: "Salva tutti i dati in localStorage con plugin Pinia." },
    ],
    resources: [
      { title: "Vue 3: Composition API", url: "https://vuejs.org/guide/extras/composition-api-faq.html" },
      { title: "Pinia: Documentation", url: "https://pinia.vuejs.org/" },
    ],
  },

  "graphql-api": {
    overview:
      "Server GraphQL con Apollo Server: schema tipizzato, resolvers modulari, mutations, subscriptions real-time, autenticazione con context e caching.",
    learningGoals: [
      "Definire schema GraphQL con SDL",
      "Implementare resolvers e data sources",
      "Gestire mutations e subscriptions",
      "Autenticare utenti tramite context",
      "Ottimizzare con DataLoader e caching",
    ],
    prerequisites: ["Node.js intermedio", "TypeScript", "Database relazionale"],
    steps: [
      { title: "Setup Apollo Server", description: "Configura Apollo Server con TypeScript e Prisma." },
      { title: "Schema e types", description: "Definisci lo schema con tipi, query e mutation." },
      { title: "Resolvers", description: "Implementa i resolvers per query e mutation." },
      { title: "Relazioni e nested queries", description: "Gestisci relazioni tipo User → Posts → Comments." },
      { title: "Autenticazione", description: "Aggiungi JWT authentication nel context di Apollo." },
      { title: "Subscriptions", description: "Implementa subscriptions WebSocket per dati real-time." },
      { title: "Caching e DataLoader", description: "Ottimizza con DataLoader per evitare N+1 queries." },
    ],
    resources: [
      { title: "Apollo Server: Documentation", url: "https://www.apollographql.com/docs/apollo-server/" },
      { title: "GraphQL: Learn", url: "https://graphql.org/learn/" },
    ],
  },

  "component-library": {
    overview:
      "Libreria di componenti React riutilizzabili documentata con Storybook. Include Button, Input, Modal, Toast, Table e più. Con test, TypeScript e design tokens.",
    learningGoals: [
      "Progettare componenti riutilizzabili e composabili",
      "Documentare con Storybook stories e controls",
      "Scrivere test con Testing Library",
      "Usare TypeScript per props tipizzate",
      "Pubblicare su npm (opzionale)",
    ],
    prerequisites: ["React intermedio", "TypeScript", "CSS-in-JS o Tailwind"],
    steps: [
      { title: "Setup monorepo", description: "Configura il progetto con Storybook, Tailwind e TypeScript." },
      { title: "Design tokens", description: "Definisci colori, spacing, typography e breakpoints." },
      { title: "Componenti base", description: "Crea Button, Input, Badge, Avatar con varianti." },
      { title: "Componenti avanzati", description: "Implementa Modal, Dropdown, Toast e Table." },
      { title: "Storybook stories", description: "Scrivi stories con controls e docs per ogni componente." },
      { title: "Testing", description: "Aggiungi test unitari con React Testing Library." },
      { title: "Build e publish", description: "Configura la build e pubblica la libreria (opzionale)." },
    ],
    resources: [
      { title: "Storybook: Documentation", url: "https://storybook.js.org/docs/react/get-started/introduction" },
      { title: "React Testing Library", url: "https://testing-library.com/docs/react-testing-library/intro/" },
    ],
  },

  "notification-system": {
    overview:
      "Sistema di notifiche real-time con code prioritizzate, WebSocket per push istantaneo, fallback polling, preferenze utente e badge contatori non letti.",
    learningGoals: [
      "Implementare WebSocket con Socket.io",
      "Gestire code di messaggi con Redis",
      "Creare un sistema di priorità notifiche",
      "Implementare fallback polling",
      "Gestire preferenze e muting per utente",
    ],
    prerequisites: ["Node.js intermedio", "WebSocket concetti", "Redis base"],
    steps: [
      { title: "Setup server", description: "Configura Node.js con Socket.io e Redis." },
      { title: "Modello notifiche", description: "Definisci tipi di notifica, priorità e payload." },
      { title: "WebSocket server", description: "Implementa la connessione real-time con rooms per utente." },
      { title: "Coda notifiche", description: "Usa Redis per gestire la coda e le notifiche pendenti." },
      { title: "Client UI", description: "Crea il componente notifiche con badge, dropdown e lista." },
      { title: "Preferenze", description: "Implementa le impostazioni per tipo notifica e canale." },
      { title: "Fallback polling", description: "Aggiungi polling automatico quando WebSocket non è disponibile." },
    ],
    resources: [
      { title: "Socket.io: Documentation", url: "https://socket.io/docs/v4/" },
      { title: "Redis: Quick Start", url: "https://redis.io/docs/getting-started/" },
    ],
  },

  "image-gallery": {
    overview:
      "Galleria immagini con upload drag & drop, ottimizzazione automatica via Cloudinary, sistema di tag, ricerca full-text, album e condivisione con link pubblici.",
    learningGoals: [
      "Gestire upload file con drag & drop",
      "Integrare Cloudinary per ottimizzazione immagini",
      "Implementare sistema di tag e ricerca",
      "Creare album e gestire permessi",
      "Generare link di condivisione",
    ],
    prerequisites: ["Next.js base", "Prisma", "File upload concetti"],
    steps: [
      { title: "Setup progetto", description: "Configura Next.js, Prisma e account Cloudinary." },
      { title: "Upload component", description: "Crea il componente upload con dropzone e progress bar." },
      { title: "Cloudinary integration", description: "Integra Cloudinary per upload e trasformazioni automatiche." },
      { title: "Galleria e lightbox", description: "Mostra le immagini in griglia con lightbox navigabile." },
      { title: "Tag e ricerca", description: "Aggiungi tag alle immagini e implementa la ricerca." },
      { title: "Album", description: "Crea album per organizzare le immagini con cover personalizzata." },
      { title: "Condivisione", description: "Genera link pubblici per condividere album e singole immagini." },
    ],
    resources: [
      { title: "Cloudinary: Node.js SDK", url: "https://cloudinary.com/documentation/node_integration" },
      { title: "react-dropzone", url: "https://react-dropzone.js.org/" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // ADVANCED (10)
  // ══════════════════════════════════════════════════════

  "ecommerce-fullstack": {
    overview:
      "E-commerce completo full-stack: catalogo, carrello, pagamenti con Stripe, area utente con ordini, sistema di reviews, pannello admin per gestione prodotti e ordini.",
    learningGoals: [
      "Architettura full-stack con Next.js e Prisma",
      "Integrare pagamenti con Stripe Checkout",
      "Gestire ordini con stato e webhook",
      "Creare pannello admin protetto",
      "Implementare reviews e rating",
    ],
    prerequisites: ["Next.js intermedio", "Prisma", "PostgreSQL", "API REST"],
    steps: [
      { title: "Setup full-stack", description: "Configura Next.js, Prisma, PostgreSQL e Stripe account." },
      { title: "Schema database", description: "Modella Product, User, Order, OrderItem e Review." },
      { title: "Catalogo prodotti", description: "Lista prodotti con filtri, ricerca e paginazione." },
      { title: "Carrello e wishlist", description: "Implementa carrello persistente e wishlist con Zustand." },
      { title: "Checkout Stripe", description: "Integra Stripe Checkout con webhook per conferma pagamento." },
      { title: "Ordini utente", description: "Crea la dashboard utente con storico ordini e tracking." },
      { title: "Pannello admin", description: "Gestisci prodotti, ordini e utenti dal pannello admin." },
      { title: "Reviews e rating", description: "Sistema di recensioni con stelle, testo e foto." },
      { title: "Deploy e ottimizzazione", description: "Deploy su Vercel con ottimizzazione immagini e caching." },
    ],
    resources: [
      { title: "Stripe: Checkout Docs", url: "https://stripe.com/docs/payments/checkout" },
      { title: "Prisma: Relations", url: "https://www.prisma.io/docs/concepts/components/prisma-schema/relations" },
      { title: "Next.js: API Routes", url: "https://nextjs.org/docs/api-routes/introduction" },
    ],
  },

  "chat-app": {
    overview:
      "Applicazione di chat in tempo reale con stanze, messaggi privati, typing indicator, notifiche push, allegati e cronologia conversazioni persistente.",
    learningGoals: [
      "Gestire comunicazione real-time con Socket.io",
      "Implementare rooms e messaggi privati",
      "Creare typing indicators e presence",
      "Gestire file allegati con upload",
      "Persistere conversazioni nel database",
    ],
    prerequisites: ["Next.js intermedio", "WebSocket", "Database"],
    steps: [
      { title: "Setup real-time", description: "Configura Next.js con Socket.io server e Prisma." },
      { title: "Autenticazione", description: "Implementa registrazione, login e profilo con avatar." },
      { title: "Chat UI", description: "Crea l'interfaccia chat con sidebar contatti e area messaggi." },
      { title: "Messaggi real-time", description: "Implementa invio e ricezione messaggi via WebSocket." },
      { title: "Rooms e gruppi", description: "Crea stanze di chat con gestione membri." },
      { title: "Typing e presence", description: "Aggiungi typing indicator e stato online/offline." },
      { title: "Allegati", description: "Implementa invio file e immagini nei messaggi." },
      { title: "Notifiche", description: "Aggiungi notifiche push e badge messaggi non letti." },
    ],
    resources: [
      { title: "Socket.io: Chat Tutorial", url: "https://socket.io/get-started/chat" },
      { title: "Prisma: Pagination", url: "https://www.prisma.io/docs/concepts/components/prisma-client/pagination" },
    ],
  },

  "project-management": {
    overview:
      "Tool di project management ispirato a Trello: board con liste e card, drag & drop, assegnazione membri, deadline, label, commenti e notifiche attività.",
    learningGoals: [
      "Architettura complessa con board/list/card",
      "Drag & drop avanzato tra liste",
      "Assegnazioni e permessi multi-utente",
      "Real-time updates con WebSocket",
      "Ottimizzare per performance con liste grandi",
    ],
    prerequisites: ["React avanzato", "Node.js", "PostgreSQL", "Redis"],
    steps: [
      { title: "Architettura e database", description: "Progetta schema per Board, List, Card, User e Activity." },
      { title: "API backend", description: "Implementa API REST per tutte le operazioni CRUD." },
      { title: "Board view", description: "Crea la visualizzazione board con liste e card." },
      { title: "Drag & Drop", description: "Implementa DnD tra liste e all'interno delle liste." },
      { title: "Card details", description: "Modal card con descrizione, checklist, allegati e commenti." },
      { title: "Membri e permessi", description: "Gestisci ruoli: owner, admin, member, viewer." },
      { title: "Real-time sync", description: "Sincronizza le modifiche in tempo reale tra utenti." },
      { title: "Notifiche e attività", description: "Feed attività e notifiche per menzioni e deadline." },
    ],
    resources: [
      { title: "dnd-kit: Sortable", url: "https://dndkit.com/docs/presets/sortable" },
      { title: "PostgreSQL: Row Level Security", url: "https://www.postgresql.org/docs/current/ddl-rowsecurity.html" },
    ],
  },

  "video-streaming": {
    overview:
      "Piattaforma video con upload, transcoding automatico via FFmpeg, streaming adattivo HLS, player personalizzato, commenti, playlist e raccomandazioni.",
    learningGoals: [
      "Gestire upload e processing di video",
      "Transcoding con FFmpeg in background",
      "Implementare streaming adattivo HLS",
      "Creare un video player personalizzato",
      "Gestire storage su AWS S3 o compatibili",
    ],
    prerequisites: ["Next.js avanzato", "FFmpeg concetti", "AWS S3", "PostgreSQL"],
    steps: [
      { title: "Setup infrastruttura", description: "Configura Next.js, S3 bucket, FFmpeg e database." },
      { title: "Upload video", description: "Implementa upload chunked con progress bar." },
      { title: "Transcoding pipeline", description: "Processa video in background: thumbnail, multi-qualità HLS." },
      { title: "Video player", description: "Crea il player con controlli custom, qualità adattiva e fullscreen." },
      { title: "Pagina video", description: "Mostra video con titolo, descrizione, views e tags." },
      { title: "Commenti e interazioni", description: "Aggiungi commenti, like e sistema di segnalazione." },
      { title: "Playlist", description: "Crea playlist pubbliche e private con autoplay." },
      { title: "Raccomandazioni", description: "Implementa video correlati basati su tag e watch history." },
    ],
    resources: [
      { title: "FFmpeg: Documentation", url: "https://ffmpeg.org/documentation.html" },
      { title: "AWS S3: Node.js SDK", url: "https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/s3-examples.html" },
      { title: "HLS.js: Player", url: "https://github.com/video-dev/hls.js/" },
    ],
  },

  "cicd-pipeline": {
    overview:
      "Configura una pipeline CI/CD completa con GitHub Actions: test automatici, lint, build, deploy su staging e production, notifiche Slack e rollback automatico.",
    learningGoals: [
      "Creare workflow GitHub Actions complessi",
      "Configurare test e lint automatici",
      "Implementare deploy multi-ambiente",
      "Containerizzare con Docker e Docker Compose",
      "Gestire secrets e variabili d'ambiente",
    ],
    prerequisites: ["Git avanzato", "Docker base", "Node.js", "YAML"],
    steps: [
      { title: "Dockerizzazione", description: "Crea Dockerfile e docker-compose per l'applicazione." },
      { title: "Workflow base", description: "Configura GitHub Actions con trigger su push e PR." },
      { title: "Test e lint", description: "Aggiungi job per eseguire test, lint e type-check." },
      { title: "Build e artifact", description: "Configura la build e il salvataggio degli artifact." },
      { title: "Deploy staging", description: "Automatizza il deploy su ambiente di staging." },
      { title: "Deploy production", description: "Configura il deploy su production con approvazione manuale." },
      { title: "Notifiche e monitoring", description: "Aggiungi notifiche Slack e monitoring post-deploy." },
      { title: "Rollback", description: "Implementa il rollback automatico in caso di fallimento." },
    ],
    resources: [
      { title: "GitHub Actions: Documentation", url: "https://docs.github.com/en/actions" },
      { title: "Docker: Best Practices", url: "https://docs.docker.com/develop/develop-images/dockerfile_best-practices/" },
    ],
  },

  "monorepo-turborepo": {
    overview:
      "Workspace monorepo con Turborepo: app frontend React, backend Node.js, libreria di componenti condivisa, pipeline di build ottimizzata con caching e task paralleli.",
    learningGoals: [
      "Configurare un monorepo con Turborepo",
      "Gestire workspace con package condivisi",
      "Ottimizzare build con caching remoto",
      "Condividere codice tra frontend e backend",
      "Configurare CI per monorepo",
    ],
    prerequisites: ["TypeScript avanzato", "npm workspaces", "React", "Node.js"],
    steps: [
      { title: "Setup Turborepo", description: "Inizializza il monorepo con workspace apps/ e packages/." },
      { title: "Package condiviso", description: "Crea il package shared con tipi, utilità e configurazioni." },
      { title: "App frontend", description: "Configura l'app React che importa dal package condiviso." },
      { title: "App backend", description: "Configura l'API Node.js che condivide tipi e validazione." },
      { title: "Component library", description: "Crea un package UI con componenti condivisi." },
      { title: "Pipeline build", description: "Configura turbo.json con task, dipendenze e caching." },
      { title: "CI/CD", description: "Configura GitHub Actions con Turborepo remote caching." },
    ],
    resources: [
      { title: "Turborepo: Getting Started", url: "https://turbo.build/repo/docs" },
      { title: "npm: Workspaces", url: "https://docs.npmjs.com/cli/using-npm/workspaces" },
    ],
  },

  "oauth-provider": {
    overview:
      "Implementa un OAuth 2.0 provider completo: authorization code flow con PKCE, client credentials, refresh tokens, scopes, consent screen e gestione client app.",
    learningGoals: [
      "Comprendere OAuth 2.0 e OpenID Connect",
      "Implementare authorization code flow con PKCE",
      "Gestire token lifecycle: access, refresh, revoke",
      "Creare una consent screen",
      "Proteggere con rate limiting e logging",
    ],
    prerequisites: ["Node.js avanzato", "Crittografia base", "PostgreSQL", "JWT"],
    steps: [
      { title: "Setup e modelli", description: "Configura Express, PostgreSQL e schema per Client, Token, AuthCode." },
      { title: "Registrazione client", description: "API per registrare app client con redirect URI e scopes." },
      { title: "Authorization endpoint", description: "Implementa /authorize con login, consent e generazione code." },
      { title: "Token endpoint", description: "Implementa /token per scambiare code → access + refresh token." },
      { title: "PKCE", description: "Aggiungi Proof Key for Code Exchange per client pubblici." },
      { title: "Scopes e permessi", description: "Gestisci granularmente i permessi con scopes." },
      { title: "Token revocation", description: "Implementa revoca token e logout." },
      { title: "Security hardening", description: "Aggiungi rate limiting, logging, CSRF protection." },
    ],
    resources: [
      { title: "OAuth 2.0: RFC 6749", url: "https://datatracker.ietf.org/doc/html/rfc6749" },
      { title: "PKCE: RFC 7636", url: "https://datatracker.ietf.org/doc/html/rfc7636" },
    ],
  },

  "headless-cms": {
    overview:
      "CMS headless con editor WYSIWYG (TipTap), API GraphQL, media library, versioning contenuti, pubblicazione schedulata, webhook per notificare i consumer e ruoli utente.",
    learningGoals: [
      "Creare un editor WYSIWYG con TipTap",
      "Esporre contenuti via API GraphQL",
      "Gestire media library con upload",
      "Implementare versioning e draft/publish",
      "Configurare webhook per eventi",
    ],
    prerequisites: ["Next.js avanzato", "Prisma", "GraphQL", "PostgreSQL"],
    steps: [
      { title: "Setup CMS", description: "Configura Next.js, Prisma, Apollo Server e TipTap." },
      { title: "Content model", description: "Crea il sistema per definire tipi di contenuto con campi custom." },
      { title: "Editor", description: "Implementa l'editor WYSIWYG con TipTap e toolbar completa." },
      { title: "API GraphQL", description: "Esponi i contenuti via GraphQL con filtri e paginazione." },
      { title: "Media library", description: "Crea la libreria media con upload, crop e organizzazione." },
      { title: "Versioning", description: "Implementa draft, pubblicazione, versioning e rollback." },
      { title: "Webhook", description: "Configura webhook per notificare consumer su publish/update." },
      { title: "Ruoli e permessi", description: "Gestisci ruoli: admin, editor, writer, viewer." },
    ],
    resources: [
      { title: "TipTap: Documentation", url: "https://tiptap.dev/docs/editor/introduction" },
      { title: "Apollo Server: Schema", url: "https://www.apollographql.com/docs/apollo-server/schema/schema" },
    ],
  },

  "analytics-dashboard": {
    overview:
      "Dashboard analytics real-time: tracking eventi custom, grafici live che si aggiornano via WebSocket, funnel analysis, cohort analysis, heatmap e export report.",
    learningGoals: [
      "Progettare un sistema di tracking eventi",
      "Visualizzare dati real-time con WebSocket",
      "Implementare funnel e cohort analysis",
      "Creare heatmap e grafici interattivi",
      "Ottimizzare query per grandi volumi di dati",
    ],
    prerequisites: ["Next.js avanzato", "Database analytics", "WebSocket", "Redis"],
    steps: [
      { title: "Tracking SDK", description: "Crea un SDK leggero per tracciare eventi dal browser." },
      { title: "Ingestione dati", description: "API per ricevere e bufferizzare eventi ad alto throughput." },
      { title: "Storage e aggregazioni", description: "Configura il database per query analitiche veloci." },
      { title: "Dashboard overview", description: "Crea la dashboard con KPI, grafici trend e mappa." },
      { title: "Real-time view", description: "Implementa la vista real-time con WebSocket e live counter." },
      { title: "Funnel analysis", description: "Crea il funnel builder con step personalizzabili." },
      { title: "Cohort analysis", description: "Implementa la tabella cohort con retention percentuale." },
      { title: "Export e report", description: "Genera report PDF/CSV e scheduling automatico email." },
    ],
    resources: [
      { title: "ClickHouse: Documentation", url: "https://clickhouse.com/docs" },
      { title: "D3.js: Data Visualization", url: "https://d3js.org/" },
    ],
  },

  "ai-chatbot": {
    overview:
      "Chatbot AI con OpenAI: streaming response, conversation history persistente, RAG (Retrieval Augmented Generation) con documenti caricati, pannello di configurazione e analytics uso.",
    learningGoals: [
      "Integrare OpenAI API con streaming",
      "Implementare Retrieval Augmented Generation",
      "Gestire conversation history e context window",
      "Creare un pannello di configurazione AI",
      "Monitorare usage e costi",
    ],
    prerequisites: ["Next.js avanzato", "OpenAI API", "Prisma", "Embeddings concetti"],
    steps: [
      { title: "Setup AI", description: "Configura Next.js, Vercel AI SDK e OpenAI API key." },
      { title: "Chat base", description: "Implementa chat con streaming response e UI conversazionale." },
      { title: "Conversation history", description: "Salva e carica conversazioni con paginazione." },
      { title: "RAG: document upload", description: "Permetti upload documenti PDF/TXT e genera embeddings." },
      { title: "RAG: retrieval", description: "Recupera chunks rilevanti e iniettali nel prompt." },
      { title: "Pannello config", description: "Crea impostazioni per model, temperature, system prompt." },
      { title: "Analytics", description: "Traccia token usage, costi stimati e conversazioni per utente." },
      { title: "Deploy", description: "Configura edge functions per streaming veloce e deploy." },
    ],
    resources: [
      { title: "Vercel AI SDK", url: "https://sdk.vercel.ai/docs" },
      { title: "OpenAI: API Reference", url: "https://platform.openai.com/docs/api-reference" },
      { title: "LangChain: RAG", url: "https://js.langchain.com/docs/use_cases/question_answering/" },
    ],
  },
};

/** Restituisce i dettagli di un progetto, o un fallback generico */
export function getProjectDetails(slug: string, title: string): ProjectDetail {
  if (PROJECT_DETAILS[slug]) return PROJECT_DETAILS[slug];

  // Fallback generico per slug non mappati (non dovrebbe accadere)
  return {
    overview: `Progetto guidato "${title}" — segui gli step per costruire l'applicazione completa.`,
    learningGoals: [
      "Applicare le tecnologie dello stack in un progetto reale",
      "Comprendere l'architettura dell'applicazione",
      "Scrivere codice pulito e manutenibile",
      "Effettuare il deploy del progetto finito",
    ],
    prerequisites: ["Conoscenze di base delle tecnologie nello stack"],
    steps: [
      { title: "Setup progetto", description: "Configura l'ambiente di sviluppo e le dipendenze." },
      { title: "Struttura base", description: "Crea la struttura di file e cartelle del progetto." },
      { title: "Funzionalità core", description: "Implementa le funzionalità principali dell'applicazione." },
      { title: "UI e styling", description: "Aggiungi lo stile e l'interfaccia utente." },
      { title: "Testing e deploy", description: "Testa l'applicazione e pubblicala." },
    ],
    resources: [],
  };
}
