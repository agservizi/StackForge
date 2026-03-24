// ─── Quizzes Data ─── 22 quiz (uno per categoria) + domande demo espanse ───

export type QuizDifficulty = "Principiante" | "Intermedio" | "Avanzato";

export interface Quiz {
  id: string;
  title: string;
  description: string;
  technology: string;
  questionsCount: number;
  difficulty: QuizDifficulty;
  bestScore: number | null;
  attempts: number;
  category?: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const QUIZZES: Quiz[] = [
  // ──── Fondamentali & HTML ────
  { id: "q1", title: "Fondamenti HTML", description: "HTML semantico, form, accessibilità, meta tag e best practices per pagine web moderne.", technology: "HTML", questionsCount: 10, difficulty: "Principiante", bestScore: 90, attempts: 2, category: "html" },
  { id: "q2", title: "HTML5 APIs & Multimedia", description: "Canvas, geolocation, drag & drop, Web Storage, audio/video e le API HTML5 native.", technology: "HTML", questionsCount: 10, difficulty: "Intermedio", bestScore: null, attempts: 0, category: "html" },

  // ──── CSS ────
  { id: "q3", title: "CSS Selettori e Box Model", description: "Specificità, cascata, box model, posizionamento e display properties fondamentali.", technology: "CSS", questionsCount: 10, difficulty: "Principiante", bestScore: null, attempts: 0, category: "css" },
  { id: "q4", title: "CSS Avanzato", description: "Flexbox, Grid, animazioni, custom properties, pseudo-elements e responsive design.", technology: "CSS", questionsCount: 12, difficulty: "Intermedio", bestScore: 75, attempts: 1, category: "css" },

  // ──── JavaScript ────
  { id: "q5", title: "JavaScript Fondamentali", description: "Variabili, tipi, operatori, funzioni, array e oggetti. Le basi del linguaggio.", technology: "JavaScript", questionsCount: 12, difficulty: "Principiante", bestScore: null, attempts: 0, category: "javascript" },
  { id: "q6", title: "JavaScript Core Avanzato", description: "Scope, closures, prototipi, async/await, event loop e pattern avanzati.", technology: "JavaScript", questionsCount: 15, difficulty: "Intermedio", bestScore: null, attempts: 0, category: "javascript" },

  // ──── TypeScript ────
  { id: "q7", title: "TypeScript Mastery", description: "Generics, utility types, conditional types, mapped types, type inference e decorators.", technology: "TypeScript", questionsCount: 12, difficulty: "Avanzato", bestScore: null, attempts: 0, category: "typescript" },

  // ──── PHP ────
  { id: "q8", title: "PHP Fondamentali", description: "Sintassi, array, funzioni, OOP, PDO e gestione degli errori in PHP moderno.", technology: "PHP", questionsCount: 10, difficulty: "Principiante", bestScore: null, attempts: 0, category: "php" },

  // ──── Node.js ────
  { id: "q9", title: "Node.js Core", description: "Event loop, modules, streams, buffer, file system e gestione processi.", technology: "Node.js", questionsCount: 12, difficulty: "Intermedio", bestScore: null, attempts: 0, category: "nodejs" },

  // ──── React ────
  { id: "q10", title: "React Hooks & Patterns", description: "useState, useEffect, useCallback, useMemo, custom hooks e pattern di composizione.", technology: "React", questionsCount: 15, difficulty: "Intermedio", bestScore: null, attempts: 0, category: "react" },

  // ──── Next.js ────
  { id: "q11", title: "Next.js App Router", description: "Server Components, data fetching, caching, middleware, ISR e deployment.", technology: "Next.js", questionsCount: 10, difficulty: "Avanzato", bestScore: null, attempts: 0, category: "nextjs" },

  // ──── Vue.js & Angular ────
  { id: "q12", title: "Vue.js Essentials", description: "Composition API, reattività, componenti, Pinia, Vue Router e lifecycle hooks.", technology: "Vue.js", questionsCount: 10, difficulty: "Intermedio", bestScore: null, attempts: 0, category: "frontend-frameworks" },
  { id: "q13", title: "Angular Fundamentals", description: "Components, services, dependency injection, RxJS, routing e template syntax.", technology: "Angular", questionsCount: 10, difficulty: "Intermedio", bestScore: null, attempts: 0, category: "frontend-frameworks" },

  // ──── Database ────
  { id: "q14", title: "SQL & PostgreSQL", description: "Query, JOIN, indici, transazioni, viste, trigger e ottimizzazione performance.", technology: "PostgreSQL", questionsCount: 12, difficulty: "Intermedio", bestScore: null, attempts: 0, category: "database" },
  { id: "q15", title: "MongoDB & NoSQL", description: "Documenti, query, aggregation pipeline, indici, replica sets e schema design.", technology: "MongoDB", questionsCount: 10, difficulty: "Intermedio", bestScore: null, attempts: 0, category: "database" },

  // ──── API & Web Services ────
  { id: "q16", title: "REST API Design", description: "HTTP methods, status codes, autenticazione, versionamento e best practices REST.", technology: "Node.js", questionsCount: 10, difficulty: "Intermedio", bestScore: null, attempts: 0, category: "api" },

  // ──── Git ────
  { id: "q17", title: "Git & Version Control", description: "Comandi base, branching, merging, rebasing, cherry-pick e workflow collaborativo.", technology: "Git", questionsCount: 10, difficulty: "Principiante", bestScore: null, attempts: 0, category: "git" },

  // ──── Express.js ────
  { id: "q18", title: "Express.js Deep Dive", description: "Routing, middleware, error handling, template engines e pattern avanzati.", technology: "Express", questionsCount: 10, difficulty: "Intermedio", bestScore: null, attempts: 0, category: "expressjs" },

  // ──── Tailwind CSS ────
  { id: "q19", title: "Tailwind CSS Mastery", description: "Utility classes, responsive design, customizzazione, plugin e best practices.", technology: "Tailwind CSS", questionsCount: 10, difficulty: "Principiante", bestScore: null, attempts: 0, category: "tailwindcss" },

  // ──── DevOps ────
  { id: "q20", title: "DevOps & Docker", description: "Container, immagini, docker-compose, CI/CD, environment e deployment strategies.", technology: "Docker", questionsCount: 10, difficulty: "Intermedio", bestScore: null, attempts: 0, category: "devops" },

  // ──── Sicurezza Web ────
  { id: "q21", title: "Web Security Essentials", description: "XSS, CSRF, SQL injection, CORS, autenticazione sicura e OWASP Top 10.", technology: "JavaScript", questionsCount: 12, difficulty: "Avanzato", bestScore: null, attempts: 0, category: "sicurezza" },

  // ──── Testing ────
  { id: "q22", title: "Testing Web Applications", description: "Unit test, integration test, E2E, mocking, coverage e TDD/BDD.", technology: "JavaScript", questionsCount: 10, difficulty: "Intermedio", bestScore: null, attempts: 0, category: "testing" },
];

// ─── Domande specifiche per ogni quiz (5 domande ciascuno) ───

export const QUIZ_QUESTIONS: Record<string, QuizQuestion[]> = {
  // ──── q1: Fondamenti HTML ────
  q1: [
    { id: 1, question: "Quale tag HTML5 è usato per raggruppare contenuti di navigazione?", options: ["<div id='nav'>", "<navigation>", "<nav>", "<menu>"], correct: 2, explanation: "Il tag `<nav>` è l'elemento semantico HTML5 per raggruppare link di navigazione." },
    { id: 2, question: "Qual è la differenza tra `<section>` e `<div>`?", options: ["Nessuna differenza", "<section> è semantico e rappresenta un gruppo tematico", "<div> è più veloce", "<section> è solo per form"], correct: 1, explanation: "`<section>` è un elemento semantico che rappresenta una sezione tematica del documento, mentre `<div>` è un contenitore generico senza significato semantico." },
    { id: 3, question: "Quale attributo rende un campo di input obbligatorio?", options: ["mandatory", "required", "validate", "needed"], correct: 1, explanation: "L'attributo `required` indica al browser che il campo deve essere compilato prima dell'invio del form." },
    { id: 4, question: "Cosa fa l'attributo `alt` nel tag `<img>`?", options: ["Definisce un titolo tooltip", "Fornisce testo alternativo per accessibilità e quando l'immagine non carica", "Imposta le dimensioni", "Aggiunge un bordo"], correct: 1, explanation: "L'attributo `alt` fornisce una descrizione testuale dell'immagine, fondamentale per screen reader e quando l'immagine non è disponibile." },
    { id: 5, question: "Quale meta tag imposta il viewport per il responsive design?", options: ["<meta name='responsive'>", "<meta name='viewport' content='width=device-width, initial-scale=1'>", "<meta name='mobile'>", "<meta charset='responsive'>"], correct: 1, explanation: "Il meta viewport con `width=device-width, initial-scale=1` è essenziale per il responsive design su dispositivi mobili." },
  ],

  // ──── q2: HTML5 APIs & Multimedia ────
  q2: [
    { id: 1, question: "Quale API HTML5 permette di salvare dati nel browser senza scadenza?", options: ["sessionStorage", "localStorage", "cookieStorage", "cacheStorage"], correct: 1, explanation: "`localStorage` salva dati senza scadenza nel browser. A differenza di `sessionStorage`, i dati persistono anche dopo la chiusura del tab." },
    { id: 2, question: "Con quale elemento HTML5 si può disegnare grafica 2D tramite JavaScript?", options: ["<svg>", "<draw>", "<canvas>", "<graphic>"], correct: 2, explanation: "L'elemento `<canvas>` fornisce un'area di disegno dove JavaScript può renderizzare grafica 2D (e 3D con WebGL)." },
    { id: 3, question: "Quale API HTML5 permette di ottenere la posizione geografica dell'utente?", options: ["navigator.location", "navigator.geolocation", "window.position", "document.geo"], correct: 1, explanation: "`navigator.geolocation` è l'API che permette di richiedere la posizione GPS dell'utente (con il suo consenso)." },
    { id: 4, question: "Quale attributo del tag `<video>` avvia la riproduzione automatica?", options: ["auto", "autostart", "autoplay", "playauto"], correct: 2, explanation: "L'attributo `autoplay` avvia automaticamente la riproduzione del video. Molti browser lo bloccano senza `muted`." },
    { id: 5, question: "Cos'è il Drag and Drop API di HTML5?", options: ["Un'API per animare elementi", "Un'API nativa per trascinare e rilasciare elementi nel DOM", "Un framework CSS", "Un modulo Node.js"], correct: 1, explanation: "L'API Drag and Drop consente di rendere elementi trascinabili e definire zone di rilascio usando eventi come `dragstart`, `dragover` e `drop`." },
  ],

  // ──── q3: CSS Selettori e Box Model ────
  q3: [
    { id: 1, question: "Qual è l'ordine di specificità CSS (dal più basso al più alto)?", options: ["ID, classe, elemento", "elemento, classe, ID", "classe, ID, elemento", "elemento, ID, classe"], correct: 1, explanation: "La specificità CSS va (dal più basso): elemento (0,0,1) → classe (0,1,0) → ID (1,0,0). Gli stili inline e !important sovrascrivono tutto." },
    { id: 2, question: "Cosa include il `box-sizing: border-box`?", options: ["Solo il contenuto", "Contenuto + padding + bordo nel width", "Contenuto + margin", "Solo il bordo"], correct: 1, explanation: "Con `border-box`, la proprietà width/height include contenuto, padding e bordo. Con `content-box` (default), include solo il contenuto." },
    { id: 3, question: "Quale proprietà controlla l'ordine di sovrapposizione degli elementi?", options: ["order", "layer", "z-index", "stack"], correct: 2, explanation: "`z-index` controlla l'ordine di sovrapposizione su un asse z. Funziona solo su elementi con `position` diverso da `static`." },
    { id: 4, question: "Cosa fa `display: none` rispetto a `visibility: hidden`?", options: ["Sono identici", "display:none rimuove l'elemento dal flusso, visibility:hidden lo nasconde ma mantiene lo spazio", "visibility:hidden è più veloce", "display:none funziona solo su div"], correct: 1, explanation: "`display: none` rimuove completamente l'elemento dal flusso del documento. `visibility: hidden` lo nasconde ma mantiene lo spazio occupato." },
    { id: 5, question: "Quale pseudo-classe seleziona un elemento al passaggio del mouse?", options: [":focus", ":active", ":hover", ":visited"], correct: 2, explanation: "`:hover` si attiva quando il cursore del mouse è sopra l'elemento. `:active` si attiva al click, `:focus` quando l'elemento è in focus." },
  ],

  // ──── q4: CSS Avanzato ────
  q4: [
    { id: 1, question: "In CSS Grid, cosa fa `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))`?", options: ["Crea colonne fisse da 250px", "Crea colonne responsive che si adattano allo spazio disponibile con minimo 250px", "Crea esattamente 3 colonne", "Genera un errore CSS"], correct: 1, explanation: "`auto-fit` con `minmax()` crea un layout responsivo: le colonne hanno minimo 250px e si espandono per riempire lo spazio disponibile." },
    { id: 2, question: "Quale proprietà Flexbox distribuisce lo spazio tra gli elementi?", options: ["flex-direction", "flex-wrap", "justify-content", "align-self"], correct: 2, explanation: "`justify-content` distribuisce lo spazio lungo l'asse principale. Valori comuni: `space-between`, `space-around`, `center`." },
    { id: 3, question: "Come si crea un'animazione CSS che si ripete all'infinito?", options: ["animation: nome 2s infinite", "animation: nome 2s loop", "animation: nome 2s repeat", "transition: infinite"], correct: 0, explanation: "La keyword `infinite` nel shorthand `animation` fa ripetere l'animazione indefinitamente: `animation: nome 2s infinite`." },
    { id: 4, question: "Cosa sono le CSS Custom Properties (variabili)?", options: ["Variabili definite in JavaScript", "Proprietà con prefisso -- definite in CSS e accessibili con var()", "Plugin di PostCSS", "Variabili solo per Sass"], correct: 1, explanation: "Le Custom Properties (es. `--primary: #3b82f6`) sono variabili CSS native accessibili con `var(--primary)`. Rispettano la cascata e l'ereditarietà." },
    { id: 5, question: "Qual è la differenza tra `position: absolute` e `position: fixed`?", options: ["Non c'è differenza", "absolute è relativo al viewport, fixed al parent", "absolute è relativo al parent posizionato, fixed al viewport", "fixed non supporta z-index"], correct: 2, explanation: "`position: absolute` si posiziona rispetto all'antenato posizionato più vicino, mentre `position: fixed` rispetto al viewport." },
  ],

  // ──── q5: JavaScript Fondamentali ────
  q5: [
    { id: 1, question: "Qual è la differenza tra `let`, `const` e `var`?", options: ["Non c'è differenza", "var è function-scoped, let e const sono block-scoped. const non può essere riassegnato", "const è più veloce", "let non esiste in ES6"], correct: 1, explanation: "`var` ha scope di funzione ed è hoisted. `let` e `const` hanno scope di blocco. `const` impedisce la riassegnazione (ma non la mutazione di oggetti)." },
    { id: 2, question: "Cosa restituisce `typeof undefined`?", options: ["'null'", "'undefined'", "'void'", "'object'"], correct: 1, explanation: "`typeof undefined` restituisce la stringa `'undefined'`. Da non confondere con `typeof null` che restituisce `'object'`." },
    { id: 3, question: "Qual è il risultato di `[] == false`?", options: ["true", "false", "TypeError", "undefined"], correct: 0, explanation: "`[] == false` è `true` a causa della coercizione: l'array vuoto diventa stringa vuota `''`, che diventa `0`, e `false` diventa `0`. `0 == 0` è `true`." },
    { id: 4, question: "Quale metodo aggiunge un elemento alla fine di un array?", options: ["unshift()", "push()", "append()", "insert()"], correct: 1, explanation: "`push()` aggiunge uno o più elementi alla fine dell'array. `unshift()` li aggiunge all'inizio. `append()` non esiste sugli array." },
    { id: 5, question: "Cosa fa `parseInt('10px')`?", options: ["NaN", "10", "'10px'", "Error"], correct: 1, explanation: "`parseInt` analizza la stringa dall'inizio e restituisce il primo numero intero trovato. Si ferma al primo carattere non numerico, quindi `'10px'` → `10`." },
  ],

  // ──── q6: JavaScript Core Avanzato ────
  q6: [
    { id: 1, question: "Qual è il risultato di `typeof null` in JavaScript?", options: ["'null'", "'undefined'", "'object'", "'boolean'"], correct: 2, explanation: "`typeof null` restituisce 'object'. Questo è un bug storico di JavaScript mai corretto per retrocompatibilità." },
    { id: 2, question: "Cos'è una closure in JavaScript?", options: ["Un errore di sintassi", "Una funzione che ha accesso alle variabili del suo scope esterno anche dopo che questo è terminato", "Un modulo ES6", "Un tipo di loop"], correct: 1, explanation: "Una closure è una funzione che 'ricorda' il suo ambiente lessicale. Può accedere alle variabili dello scope in cui è stata creata anche quando eseguita altrove." },
    { id: 3, question: "Cosa restituisce `Promise.allSettled()`?", options: ["Rigetta se una promise fallisce", "Un array di risultati con status 'fulfilled' o 'rejected'", "Solo le promise risolte", "Un singolo valore"], correct: 1, explanation: "`Promise.allSettled()` attende tutte le promise e restituisce un array di oggetti con `status` e `value`/`reason`, senza mai rigettare." },
    { id: 4, question: "Cos'è l'event loop in JavaScript?", options: ["Un ciclo for speciale", "Il meccanismo che gestisce l'esecuzione di callback e operazioni asincrone", "Un framework per eventi", "Una classe ES6"], correct: 1, explanation: "L'event loop controlla il call stack e la task queue: quando lo stack è vuoto, sposta i callback dalla queue allo stack per l'esecuzione." },
    { id: 5, question: "Quale pattern usa `Symbol.iterator`?", options: ["Observer pattern", "Il protocollo iterabile che permette l'uso di for...of", "Factory pattern", "Singleton pattern"], correct: 1, explanation: "`Symbol.iterator` definisce il protocollo iterabile. Un oggetto con `[Symbol.iterator]()` può essere usato in `for...of`, spread e destructuring." },
  ],

  // ──── q7: TypeScript Mastery ────
  q7: [
    { id: 1, question: "Cosa fa il tipo utility `Partial<T>` in TypeScript?", options: ["Rende tutte le proprietà obbligatorie", "Rimuove le proprietà readonly", "Rende tutte le proprietà opzionali", "Seleziona solo alcune proprietà"], correct: 2, explanation: "`Partial<T>` rende tutte le proprietà di T opzionali. Utile per funzioni di aggiornamento parziale." },
    { id: 2, question: "Cos'è un Generic in TypeScript?", options: ["Un tipo che accetta parametri di tipo per creare componenti riutilizzabili", "Un tipo any più sicuro", "Un decoratore", "Un modulo speciale"], correct: 0, explanation: "I Generics permettono di creare funzioni, classi e interfacce che lavorano con tipi diversi mantenendo la type safety: `function identity<T>(arg: T): T`." },
    { id: 3, question: "Cosa sono le Discriminated Unions?", options: ["Union types con una proprietà comune che funge da discriminante", "Array di tipi diversi", "Interfacce con extends", "Enumerazioni stringa"], correct: 0, explanation: "Le discriminated unions usano una proprietà letterale comune (es. `type: 'circle' | 'square'`) per restringere il tipo in modo type-safe con switch/if." },
    { id: 4, question: "Quale keyword rende una proprietà non modificabile dopo l'inizializzazione?", options: ["const", "final", "readonly", "immutable"], correct: 2, explanation: "`readonly` impedisce la riassegnazione di una proprietà dopo la creazione dell'oggetto. A differenza di `const`, si usa per proprietà di oggetti e classi." },
    { id: 5, question: "Cosa fa il tipo `never` in TypeScript?", options: ["Rappresenta l'assenza di valore come undefined", "Rappresenta un tipo impossibile, usato per exhaustive checking", "È un alias per void", "Rappresenta null"], correct: 1, explanation: "`never` è il tipo per valori che non si verificano mai: funzioni che lanciano eccezioni, branch impossibili o exhaustive check in switch." },
  ],

  // ──── q8: PHP Fondamentali ────
  q8: [
    { id: 1, question: "Come si dichiara una variabile in PHP?", options: ["var nome", "let $nome", "$nome = valore", "nome = valore"], correct: 2, explanation: "In PHP le variabili iniziano sempre con `$`. Non serve dichiarare il tipo: `$nome = 'Mario';`." },
    { id: 2, question: "Quale funzione PHP previene SQL injection con PDO?", options: ["mysql_escape()", "htmlspecialchars()", "Prepared statements con prepare() e execute()", "addslashes()"], correct: 2, explanation: "I prepared statements separano query e dati: `$stmt = $pdo->prepare('SELECT * FROM users WHERE id = ?'); $stmt->execute([$id]);`" },
    { id: 3, question: "Cosa fa `password_hash()` in PHP?", options: ["Cripta una password con MD5", "Genera un hash sicuro con bcrypt (default)", "Decodifica una password", "Genera una password casuale"], correct: 1, explanation: "`password_hash()` genera un hash bcrypt sicuro con salt automatico. Da verificare con `password_verify()`. Mai usare MD5 o SHA per password!" },
    { id: 4, question: "Qual è la differenza tra `==` e `===` in PHP?", options: ["Nessuna differenza", "== confronta i valori con conversione di tipo, === confronta valore E tipo", "=== è più lento", "== funziona solo con stringhe"], correct: 1, explanation: "`==` fa confronto loose (con coercizione): `'1' == 1` è true. `===` fa confronto strict: `'1' === 1` è false. Preferire `===`." },
    { id: 5, question: "Come si definisce una classe in PHP moderno?", options: ["function Classe {}", "class Classe { constructor() {} }", "class Classe { public function __construct() {} }", "define Classe {}"], correct: 2, explanation: "In PHP le classi usano `class` con `__construct()` come costruttore. PHP 8+ supporta constructor promotion: `public function __construct(private string $name)`." },
  ],

  // ──── q9: Node.js Core ────
  q9: [
    { id: 1, question: "Cos'è l'event loop in Node.js?", options: ["Un ciclo for per gli eventi", "Il meccanismo single-threaded che gestisce operazioni I/O non bloccanti", "Un modulo npm", "Un thread pool"], correct: 1, explanation: "L'event loop è il cuore di Node.js: gestisce operazioni asincrone I/O delegandole al kernel e accodando i callback quando completano." },
    { id: 2, question: "Cosa sono gli Stream in Node.js?", options: ["Variabili per streaming video", "Interfacce per leggere/scrivere dati in modo incrementale senza caricare tutto in memoria", "API per HTTP", "Un tipo di database"], correct: 1, explanation: "Gli Stream permettono di processare dati a chunk: Readable, Writable, Transform e Duplex. Essenziali per file grandi e dati in tempo reale." },
    { id: 3, question: "Quale modulo Node.js gestisce i percorsi dei file cross-platform?", options: ["fs", "url", "path", "os"], correct: 2, explanation: "Il modulo `path` gestisce percorsi file in modo cross-platform: `path.join()`, `path.resolve()`, `path.basename()` funzionano su Windows, Mac e Linux." },
    { id: 4, question: "Cos'è `process.env` in Node.js?", options: ["Un file di configurazione", "Un oggetto che contiene le variabili d'ambiente del processo", "Un modulo per l'environment", "Un metodo per il logging"], correct: 1, explanation: "`process.env` è un oggetto con le variabili d'ambiente. Si usa per configurazioni sensibili come API keys e stringhe di connessione." },
    { id: 5, question: "Cosa fa `require()` rispetto a `import`?", options: ["Sono identici", "require è CommonJS (sincrono), import è ESM (asincrono, statico)", "import è più lento", "require è deprecato"], correct: 1, explanation: "`require()` è il sistema di moduli CommonJS (sincrono, runtime). `import/export` è ESM (statico, analizzabile, supporta tree-shaking)." },
  ],

  // ──── q10: React Hooks & Patterns ────
  q10: [
    { id: 1, question: "Quale hook di React viene usato per memorizzare il risultato di un calcolo costoso?", options: ["useCallback", "useRef", "useMemo", "useEffect"], correct: 2, explanation: "`useMemo` memorizza il valore di ritorno di una funzione, ricalcolandolo solo quando le dipendenze cambiano." },
    { id: 2, question: "Quando si usa `useCallback`?", options: ["Per memorizzare valori", "Per memorizzare funzioni ed evitare re-render di figli che ricevono la funzione come prop", "Per effetti collaterali", "Per gestire il routing"], correct: 1, explanation: "`useCallback` memorizza la funzione stessa (non il risultato). Utile quando si passano callback a componenti ottimizzati con `React.memo`." },
    { id: 3, question: "Cosa fa `useRef`?", options: ["Crea una reference DOM o un valore mutabile che persiste tra i render senza causare re-render", "Crea un nuovo stato", "Gestisce gli effetti", "Sostituisce useState"], correct: 0, explanation: "`useRef` restituisce un oggetto `{ current }` che persiste tra i render. Cambiare `.current` NON causa re-render. Utile per ref DOM e valori persistenti." },
    { id: 4, question: "Qual è il pattern corretto per un custom hook?", options: ["class useMyHook {}", "function useMyHook() { return useState(); }", "const hook = new Hook()", "export hook myHook"], correct: 1, explanation: "I custom hooks sono funzioni il cui nome inizia con `use`. Possono usare altri hooks e restituire qualsiasi valore. Es: `function useLocalStorage(key) {...}`." },
    { id: 5, question: "Cos'è il Virtual DOM in React?", options: ["Il DOM del browser", "Una rappresentazione leggera in memoria del DOM per calcolare aggiornamenti minimi", "Un plugin", "Il Shadow DOM"], correct: 1, explanation: "Il Virtual DOM è una copia in memoria del DOM reale. React lo usa per fare diffing: confronta versione precedente e nuova, aggiornando solo le parti cambiate." },
  ],

  // ──── q11: Next.js App Router ────
  q11: [
    { id: 1, question: "Cosa sono i Server Components in Next.js?", options: ["Componenti che girano solo nel browser", "Componenti renderizzati sul server che non inviano JavaScript al client", "Componenti per API route", "Componenti wrappati in 'use server'"], correct: 1, explanation: "I Server Components sono il default nell'App Router. Si renderizzano sul server, non inviano JS al client, possono accedere direttamente a DB e file system." },
    { id: 2, question: "Come si indica un Client Component in Next.js?", options: ["export client", "use client' in cima al file", "type: 'client' nel config", "client=true nel component"], correct: 1, explanation: "La direttiva `'use client'` in cima al file trasforma il componente in Client Component, abilitando hooks, eventi browser e interattività." },
    { id: 3, question: "Cos'è ISR (Incremental Static Regeneration)?", options: ["Un framework CSS", "La rigenerazione delle pagine statiche dopo la build, su richiesta, con revalidate", "Un tipo di routing", "Una tecnica di caching client"], correct: 1, explanation: "ISR permette di aggiornare pagine statiche dopo il deploy senza rebuild completo. Si usa con `revalidate` nel fetch o `export const revalidate = 60`." },
    { id: 4, question: "A cosa serve il file `loading.tsx` nell'App Router?", options: ["Carica i font", "Mostra un'interfaccia di caricamento automatica durante il fetch dei dati con Suspense", "Configura i loader", "Prepara il bundle"], correct: 1, explanation: "`loading.tsx` crea automaticamente un Suspense boundary. Il suo contenuto viene mostrato mentre la pagina o il layout stanno caricando i dati." },
    { id: 5, question: "Come funziona il middleware in Next.js?", options: ["È un plugin Express", "Un file middleware.ts nella root che intercetta richieste prima del routing", "Un componente wrapper", "Un hook speciale"], correct: 1, explanation: "Il file `middleware.ts` nella root intercetta ogni richiesta. Può fare redirect, rewrite, aggiungere headers, controllare autenticazione e geolocalizzazione." },
  ],

  // ──── q12: Vue.js Essentials ────
  q12: [
    { id: 1, question: "Cos'è la Composition API in Vue 3?", options: ["Un sostituto di Vue 2", "Un modo alternativo di organizzare la logica dei componenti usando funzioni come ref, reactive, computed", "Un plugin di routing", "Un sistema di state management"], correct: 1, explanation: "La Composition API organizza la logica per funzionalità anziché per opzione (data, methods, computed). Usa `setup()` o `<script setup>` con `ref()`, `reactive()`, `computed()`." },
    { id: 2, question: "Qual è la differenza tra `ref` e `reactive` in Vue 3?", options: ["Sono identici", "ref per valori primitivi (.value), reactive per oggetti (accesso diretto)", "reactive è deprecato", "ref è solo per il template"], correct: 1, explanation: "`ref` wrappa qualsiasi valore e richiede `.value` nel script. `reactive` funziona solo con oggetti e permette accesso diretto alle proprietà." },
    { id: 3, question: "Come si dichiara una prop in `<script setup>`?", options: ["this.props", "defineProps<{ title: string }>()", "props: ['title']", "const props = new Props()"], correct: 1, explanation: "In `<script setup>`, `defineProps` è una macro del compilatore: `defineProps<{ title: string }>()` dichiara le prop con tipo TypeScript." },
    { id: 4, question: "Cosa fa `v-model` in Vue?", options: ["Crea un modello 3D", "Binding bidirezionale tra un input e un dato reattivo", "Import di un componente", "Validazione del formulario"], correct: 1, explanation: "`v-model` è una sintassi abbreviata per `:value` + `@input`. Crea two-way binding: il dato aggiorna l'input e viceversa." },
    { id: 5, question: "Cos'è Pinia in Vue?", options: ["Un framework CSS", "Lo store manager ufficiale di Vue 3 che sostituisce Vuex", "Un router", "Un plugin per animazioni"], correct: 1, explanation: "Pinia è lo store manager raccomandato per Vue 3. Offre stores type-safe con state, getters e actions, senza mutations come Vuex." },
  ],

  // ──── q13: Angular Fundamentals ────
  q13: [
    { id: 1, question: "Cos'è la Dependency Injection (DI) in Angular?", options: ["Un pattern per importare moduli", "Un pattern dove il framework fornisce le dipendenze ai componenti tramite il costruttore", "Un plugin per il testing", "Un sistema di routing"], correct: 1, explanation: "La DI di Angular inietta automaticamente i servizi nel costruttore del componente: `constructor(private http: HttpClient)`. Il framework gestisce il ciclo di vita." },
    { id: 2, question: "Cosa sono i Decorators in Angular?", options: ["Stili CSS", "Funzioni speciali (@Component, @Injectable) che aggiungono metadata a classi, proprietà e metodi", "Plugin npm", "Tag HTML custom"], correct: 1, explanation: "I decoratori come `@Component`, `@Injectable`, `@Input` aggiungono metadata che Angular usa per configurare componenti, servizi e binding." },
    { id: 3, question: "Quale operatore RxJS si usa per cambiare Observable su nuovi input?", options: ["map", "filter", "switchMap", "tap"], correct: 2, explanation: "`switchMap` cancella la subscription precedente e si sottoscrive a un nuovo Observable. Ideale per ricerche: ogni keystroke cancella la richiesta precedente." },
    { id: 4, question: "Cos'è un Angular Module (@NgModule)?", options: ["Un file JavaScript", "Un contenitore che dichiara componenti, direttive, pipe e import altri moduli", "Un tipo di componente", "Un file di configurazione"], correct: 1, explanation: "`@NgModule` raggruppa componenti correlati, direttive e pipe. Angular 14+ supporta anche standalone components senza moduli." },
    { id: 5, question: "Come funziona il two-way binding in Angular?", options: ["v-model", "[(ngModel)]='property'", "bind='property'", "{property}"], correct: 1, explanation: "`[(ngModel)]` è la sintassi banana-in-a-box per il two-way binding. Combina property binding `[ngModel]` e event binding `(ngModelChange)`." },
  ],

  // ──── q14: SQL & PostgreSQL ────
  q14: [
    { id: 1, question: "Qual è la differenza tra `INNER JOIN` e `LEFT JOIN`?", options: ["Nessuna differenza", "INNER restituisce solo le righe con match, LEFT anche le righe senza match dalla tabella sinistra", "LEFT è più veloce", "INNER funziona solo con 2 tabelle"], correct: 1, explanation: "`INNER JOIN` restituisce solo le righe che hanno corrispondenza in entrambe le tabelle. `LEFT JOIN` include tutte le righe della tabella sinistra, con NULL dove non c'è match." },
    { id: 2, question: "Cosa fa una transazione (BEGIN...COMMIT)?", options: ["Velocizza le query", "Raggruppa operazioni garantendo che tutte vengano applicate o nessuna (atomicità)", "Crea backup automatici", "Blocca la tabella"], correct: 1, explanation: "Le transazioni garantiscono le proprietà ACID: Atomicità, Consistenza, Isolamento, Durabilità. Se qualcosa fallisce, il ROLLBACK annulla tutto." },
    { id: 3, question: "Cos'è un indice nel database?", options: ["Un numero di riga", "Una struttura dati che velocizza la ricerca sulle colonne indicizzate", "Un tipo di tabella", "Una chiave primaria"], correct: 1, explanation: "Un indice è come l'indice di un libro: permette al database di trovare righe senza scansionare tutta la tabella. Trade-off: velocizza le letture, rallenta le scritture." },
    { id: 4, question: "Cosa fa `GROUP BY` in SQL?", options: ["Ordina i risultati", "Raggruppa le righe con lo stesso valore nelle colonne specificate per usare funzioni aggregate", "Limita i risultati", "Filtra le righe"], correct: 1, explanation: "`GROUP BY` raggruppa le righe in base ai valori di una o più colonne, permettendo l'uso di funzioni aggregate come `COUNT()`, `SUM()`, `AVG()`." },
    { id: 5, question: "Qual è la differenza tra `WHERE` e `HAVING`?", options: ["Sono identici", "WHERE filtra le righe prima del GROUP BY, HAVING filtra i gruppi dopo", "HAVING è più veloce", "WHERE funziona solo con numeri"], correct: 1, explanation: "`WHERE` filtra le righe individuali prima dell'aggregazione. `HAVING` filtra i risultati di `GROUP BY` dopo l'aggregazione." },
  ],

  // ──── q15: MongoDB & NoSQL ────
  q15: [
    { id: 1, question: "Cosa sono i documenti in MongoDB?", options: ["File PDF", "Strutture dati simili a JSON (BSON) che sono l'unità base di archiviazione", "Tabelle relazionali", "File di testo"], correct: 1, explanation: "In MongoDB i dati sono archiviati come documenti BSON (Binary JSON). Ogni documento può avere una struttura diversa (schema flessibile)." },
    { id: 2, question: "Cosa fa l'operatore `$lookup` in MongoDB?", options: ["Cerca un documento", "Esegue una join tra due collection nell'aggregation pipeline", "Crea un indice", "Aggiorna un campo"], correct: 1, explanation: "`$lookup` è l'equivalente MongoDB di una LEFT JOIN SQL. Si usa nell'aggregation pipeline per unire documenti da collection diverse." },
    { id: 3, question: "Quando conviene usare embedding vs referencing?", options: ["Sempre embedding", "Embedding per dati letti insieme e con bassa cardinalità, referencing per dati indipendenti con alta cardinalità", "Sempre referencing", "Non c'è differenza"], correct: 1, explanation: "Embedding (subdocument) per dati letti insieme (es. indirizzo nel user). Referencing (ObjectId) per relazioni molti-a-molti o documenti grandi che crescono." },
    { id: 4, question: "Cos'è un Replica Set in MongoDB?", options: ["Una copia del codice", "Un gruppo di server MongoDB che mantengono copie identiche dei dati per alta disponibilità", "Un tipo di indice", "Un backup schedulato"], correct: 1, explanation: "Un Replica Set ha un primary (scritture) e più secondary (repliche). Se il primary va offline, un secondary viene eletto automaticamente." },
    { id: 5, question: "Quale operatore aggiorna un campo o lo crea se non esiste?", options: ["$update", "$set", "$modify", "$insert"], correct: 1, explanation: "`$set` imposta il valore di un campo. Se il campo non esiste, lo crea. Es: `db.users.updateOne({_id: 1}, {$set: {age: 30}})`." },
  ],

  // ──── q16: REST API Design ────
  q16: [
    { id: 1, question: "Quale metodo HTTP è idempotente e usato per aggiornare una risorsa?", options: ["POST", "PUT", "PATCH", "POST e PUT"], correct: 1, explanation: "`PUT` è idempotente: richieste ripetute producono lo stesso risultato. Sostituisce interamente la risorsa. `PATCH` modifica parzialmente e può non essere idempotente." },
    { id: 2, question: "Quale status code indica 'risorsa creata con successo'?", options: ["200 OK", "201 Created", "204 No Content", "202 Accepted"], correct: 1, explanation: "`201 Created` indica che la richiesta è stata soddisfatta e una nuova risorsa è stata creata. Tipica risposta a un POST riuscito." },
    { id: 3, question: "Cos'è la versionatura delle API?", options: ["Usare git", "Includere la versione nell'URL o header (es. /api/v1/) per gestire cambiamenti breaking", "Numerare le risposte", "Aggiornare il server"], correct: 1, explanation: "La versionatura (es. `/api/v1/users`) permette di evolvere l'API senza rompere i client esistenti. Si può versare via URL, header o query parameter." },
    { id: 4, question: "Cosa significa CORS?", options: ["Create Origin Resource Sharing", "Cross-Origin Resource Sharing: il meccanismo che permette richieste da domini diversi", "Client-Only REST Service", "Common Object Request System"], correct: 1, explanation: "CORS è un meccanismo di sicurezza del browser. Il server deve inviare header `Access-Control-Allow-Origin` per permettere richieste cross-origin." },
    { id: 5, question: "Quale status code indica 'non autorizzato'?", options: ["403 Forbidden", "401 Unauthorized", "400 Bad Request", "404 Not Found"], correct: 1, explanation: "`401 Unauthorized` indica che mancano le credenziali. `403 Forbidden` indica che l'utente è autenticato ma non ha i permessi per quella risorsa." },
  ],

  // ──── q17: Git & Version Control ────
  q17: [
    { id: 1, question: "Quale comando Git annulla l'ultimo commit mantenendo le modifiche staged?", options: ["git revert HEAD", "git reset --soft HEAD~1", "git reset --hard HEAD~1", "git undo"], correct: 1, explanation: "`git reset --soft HEAD~1` sposta HEAD indietro di un commit ma mantiene le modifiche nell'area di staging, pronte per un nuovo commit." },
    { id: 2, question: "Qual è la differenza tra `git merge` e `git rebase`?", options: ["Sono identici", "merge crea un commit di unione, rebase riscrive la cronologia applicando i commit sopra il branch target", "rebase è più sicuro", "merge è deprecato"], correct: 1, explanation: "`merge` crea un merge commit mantenendo la cronologia. `rebase` riapplica i commit sulla punta del branch target, creando una cronologia lineare." },
    { id: 3, question: "Cosa fa `git stash`?", options: ["Elimina le modifiche", "Salva temporaneamente le modifiche non committed per recuperarle dopo", "Crea un branch", "Pubblica il codice"], correct: 1, explanation: "`git stash` salva le modifiche correnti in uno stack temporaneo e ripristina il working directory pulito. `git stash pop` le riapplica." },
    { id: 4, question: "Cos'è `.gitignore`?", options: ["Un comando per ignorare errori", "Un file che specifica quali file/cartelle Git deve ignorare nel tracking", "Un branch speciale", "Un plugin Git"], correct: 1, explanation: "`.gitignore` elenca pattern di file che Git non deve tracciare: `node_modules/`, `.env`, `dist/`. Va committato nel repository." },
    { id: 5, question: "Cosa fa `git cherry-pick`?", options: ["Seleziona le modifiche migliori", "Applica un commit specifico da un branch a un altro", "Sceglie il branch da pushare", "Rimuove commit vecchi"], correct: 1, explanation: "`git cherry-pick <commit-hash>` applica le modifiche di un singolo commit specifico sul branch corrente, senza fare merge dell'intero branch." },
  ],

  // ──── q18: Express.js Deep Dive ────
  q18: [
    { id: 1, question: "Cos'è un middleware in Express?", options: ["Un plugin npm", "Una funzione con accesso a req, res e next() che può modificare la richiesta/risposta", "Un database", "Un tipo di route"], correct: 1, explanation: "I middleware sono funzioni `(req, res, next)` eseguite in sequenza. Possono modificare req/res, terminare la richiesta o passare al prossimo middleware con `next()`." },
    { id: 2, question: "Come si gestiscono gli errori in Express?", options: ["try/catch globale", "Un middleware con 4 parametri: (err, req, res, next)", "process.on('error')", "Non è possibile in Express"], correct: 1, explanation: "Il middleware error handler ha signature `(err, req, res, next)`. Va definito DOPO tutte le route. Express lo chiama quando viene passato un errore a `next(err)`." },
    { id: 3, question: "Cosa fa `express.json()`?", options: ["Invia JSON al client", "Middleware built-in che parsa il body JSON delle richieste POST/PUT", "Formatta le risposte in JSON", "Valida JSON"], correct: 1, explanation: "`express.json()` è un middleware built-in che parsa il body delle richieste con `Content-Type: application/json` e lo rende disponibile in `req.body`." },
    { id: 4, question: "Come si raggruppano le route in Express?", options: ["Moduli separati", "express.Router() per creare router modulari montabili con app.use()", "Classi Route", "File .route"], correct: 1, explanation: "`express.Router()` crea un router modulare: `const userRouter = Router(); userRouter.get('/', handler); app.use('/users', userRouter);`." },
    { id: 5, question: "Quale metodo imposta gli header della risposta?", options: ["res.header()", "res.set() o res.setHeader()", "res.writeHead()", "Tutti e tre funzionano"], correct: 3, explanation: "In Express, `res.set()`, `res.setHeader()` e `res.header()` impostano tutti gli header della risposta. `res.set()` è la forma abbreviata di Express." },
  ],

  // ──── q19: Tailwind CSS Mastery ────
  q19: [
    { id: 1, question: "Cos'è l'approccio utility-first di Tailwind?", options: ["Un framework a componenti", "Usare piccole classi utility direttamente nell'HTML invece di scrivere CSS custom", "Un preprocessore CSS", "Un plugin PostCSS"], correct: 1, explanation: "Tailwind fornisce classi utility come `p-4`, `text-lg`, `bg-blue-500` che si compongono direttamente nell'HTML, evitando di scrivere CSS personalizzato." },
    { id: 2, question: "Come si rende un layout responsive in Tailwind?", options: ["@media queries manuali", "Prefissi responsive come sm:, md:, lg: prima delle classi utility", "Un plugin responsive", "JavaScript per i breakpoint"], correct: 1, explanation: "Tailwind usa prefissi mobile-first: `md:flex` applica `display: flex` da md (768px) in su. Default senza prefisso = mobile." },
    { id: 3, question: "Cosa fa `@apply` in Tailwind?", options: ["Applica un tema", "Permette di usare le utility classes dentro CSS personalizzato per creare classi riutilizzabili", "Importa un file", "Configura il plugin"], correct: 1, explanation: "`@apply` astrae le utility in classi CSS: `.btn { @apply px-4 py-2 bg-blue-500 text-white rounded; }`. Utile per componenti ricorrenti." },
    { id: 4, question: "Come si personalizzano i colori in Tailwind?", options: ["Modificando il CSS", "Nel file tailwind.config con theme.extend.colors", "Con variabili Sass", "Non è possibile"], correct: 1, explanation: "In `tailwind.config.js` si estende il tema: `theme: { extend: { colors: { brand: '#ff6b00' } } }`. Poi si usa come `bg-brand`." },
    { id: 5, question: "Cos'è il dark mode in Tailwind?", options: ["Un plugin esterno", "Un sistema integrato che usa la classe dark: come prefisso per stili al buio", "Un tema npm", "Solo CSS custom"], correct: 1, explanation: "Tailwind supporta dark mode con il prefisso `dark:`: `bg-white dark:bg-gray-900`. Si attiva via `class` o `media` in config." },
  ],

  // ──── q20: DevOps & Docker ────
  q20: [
    { id: 1, question: "Qual è la differenza tra un'immagine Docker e un container?", options: ["Sono la stessa cosa", "L'immagine è il template readonly, il container è l'istanza in esecuzione", "Il container è il file, l'immagine l'esecuzione", "L'immagine è online, il container locale"], correct: 1, explanation: "L'immagine Docker è un template immutabile (come una classe). Il container è un'istanza in esecuzione dell'immagine (come un oggetto)." },
    { id: 2, question: "Cosa fa il file `docker-compose.yml`?", options: ["Configura Docker Desktop", "Definisce e orchestra più container (servizi) che lavorano insieme", "Crea immagini", "Gestisce i volumi"], correct: 1, explanation: "`docker-compose.yml` definisce servizi multi-container: app, database, cache. Un `docker compose up` avvia tutto l'ambiente con le dipendenze configurate." },
    { id: 3, question: "Cos'è un Dockerfile multi-stage?", options: ["Un file con più CMD", "Un Dockerfile con più istruzioni FROM per separare build e produzione, riducendo la dimensione dell'immagine finale", "Un file per più OS", "Un template per più app"], correct: 1, explanation: "Multi-stage usa più `FROM`: il primo stage compila l'app, il secondo copia solo il build output. L'immagine finale è leggera senza tool di build." },
    { id: 4, question: "Cosa fa `docker volume`?", options: ["Regola il volume audio", "Gestisce spazi di archiviazione persistenti che sopravvivono alla distruzione dei container", "Comprime le immagini", "Monitora le risorse"], correct: 1, explanation: "I volumi Docker persistono i dati indipendentemente dal ciclo di vita dei container. Essenziali per database e dati che devono sopravvivere ai restart." },
    { id: 5, question: "Cos'è CI/CD?", options: ["Un linguaggio di programmazione", "Continuous Integration e Continuous Deployment: automatizzare test, build e deploy ad ogni commit", "Container Integrated Delivery", "Un servizio cloud"], correct: 1, explanation: "CI/CD automatizza il pipeline: ogni push triggera test → build → deploy. Tool: GitHub Actions, GitLab CI, Jenkins. Riduce errori e velocizza i rilasci." },
  ],

  // ──── q21: Web Security Essentials ────
  q21: [
    { id: 1, question: "Cos'è un attacco XSS (Cross-Site Scripting)?", options: ["Un virus del computer", "L'iniezione di script malevoli in pagine web viste da altri utenti", "Un attacco DDoS", "Un tipo di SQL injection"], correct: 1, explanation: "XSS inietta JavaScript malevolo in pagine web. Può rubare cookie, sessioni e dati. Prevenzione: sanitizzare l'output, usare CSP, e funzioni di escaping." },
    { id: 2, question: "Cos'è CSRF (Cross-Site Request Forgery)?", options: ["Un tipo di XSS", "Un attacco che forza un utente autenticato a eseguire azioni indesiderate su un sito", "Un errore del server", "Un problema di password"], correct: 1, explanation: "CSRF inganna il browser a fare richieste authenticate a un sito fidato. Prevenzione: token CSRF, SameSite cookies, verificare header Origin/Referer." },
    { id: 3, question: "Cos'è il Content Security Policy (CSP)?", options: ["Una politica aziendale", "Un header HTTP che controlla da quali origini il browser può caricare risorse", "Un certificato SSL", "Un firewall software"], correct: 1, explanation: "CSP è un header che definisce le origini permesse per script, stili, immagini, etc. Previene XSS e data injection: `Content-Security-Policy: default-src 'self'`." },
    { id: 4, question: "Come si devono salvare le password nel database?", options: ["In chiaro", "Con MD5", "Con un hash sicuro (bcrypt/Argon2) con salt", "Criptate con AES"], correct: 2, explanation: "Le password vanno hashate con bcrypt o Argon2 (con salt automatico). Mai in chiaro o con hash veloci (MD5, SHA). L'hash è irreversibile, la cifratura no." },
    { id: 5, question: "Cosa sono le OWASP Top 10?", options: ["I 10 linguaggi più sicuri", "La classifica delle 10 vulnerabilità web più critiche, aggiornata periodicamente da OWASP", "I 10 migliori firewall", "Le 10 regole del GDPR"], correct: 1, explanation: "Le OWASP Top 10 elencano le vulnerabilità più critiche: Broken Access Control, Injection, Cryptographic Failures, etc. Referenza essenziale per la sicurezza web." },
  ],

  // ──── q22: Testing Web Applications ────
  q22: [
    { id: 1, question: "Qual è la differenza tra unit test e integration test?", options: ["Sono la stessa cosa", "Unit test verifica singole unità isolate, integration test verifica l'interazione tra componenti", "Integration test è più veloce", "Unit test copre più codice"], correct: 1, explanation: "Unit test: testa una funzione/componente in isolamento con mock. Integration test: testa l'interazione tra più moduli, API, database insieme." },
    { id: 2, question: "Cos'è il mocking nel testing?", options: ["Deridere il codice", "Sostituire dipendenze reali con versioni simulate per isolare il codice sotto test", "Testare la UI", "Generare dati casuali"], correct: 1, explanation: "Il mocking crea versioni fake di dipendenze (API, database, moduli). Permette di testare il codice in isolamento controllando input e output delle dipendenze." },
    { id: 3, question: "Cosa misura il code coverage?", options: ["La qualità del codice", "La percentuale di codice sorgente eseguita durante i test", "La velocità dei test", "Il numero di bug trovati"], correct: 1, explanation: "Il code coverage misura quali righe, branch, funzioni e statement sono stati eseguiti dai test. 100% coverage non garantisce 0 bug, ma coverage basso indica aree non testate." },
    { id: 4, question: "Cos'è il TDD (Test-Driven Development)?", options: ["Testing dopo lo sviluppo", "Scrivere i test PRIMA del codice: Red (test fails) → Green (implement) → Refactor", "Un framework di testing", "Debug-driven development"], correct: 1, explanation: "TDD segue il ciclo Red-Green-Refactor: scrivi un test che fallisce, implementa il codice minimo per farlo passare, ricavane refactor. Migliora il design del codice." },
    { id: 5, question: "Cosa sono i test E2E (End-to-End)?", options: ["Test delle endpoint API", "Test che simulano l'interazione completa dell'utente con l'app dal browser", "Test di unità end-to-end", "Test di performance"], correct: 1, explanation: "I test E2E simulano un utente reale: navigano, compilano form, cliccano bottoni e verificano il risultato. Tool: Playwright, Cypress, Selenium." },
  ],
};

// Funzione helper per ottenere le domande di un quiz, randomizzate
export function getQuizQuestions(quizId: string, shuffle = true): QuizQuestion[] {
  const pool = QUIZ_QUESTIONS[quizId];
  if (!pool) return [];
  if (!shuffle) return pool;

  // Fisher-Yates shuffle sulle domande
  const shuffled = [...pool].sort(() => Math.random() - 0.5);

  // Shuffle anche le opzioni rimappando l'indice corretto
  return shuffled.map((q) => {
    const indices = q.options.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return {
      ...q,
      options: indices.map((i) => q.options[i]),
      correct: indices.indexOf(q.correct),
    };
  });
}
