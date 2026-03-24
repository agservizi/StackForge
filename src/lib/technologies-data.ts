// ══════════════════════════════════════════════════════════════════════════════
// STACKFORGE — DATI SPECIFICI PER TECNOLOGIA
// Contenuti unici per ogni pagina /technologies/[slug]
// ══════════════════════════════════════════════════════════════════════════════

import { MOCK_COURSES, COURSE_CATEGORIES } from "./courses-data";
import { EXERCISES } from "./exercises-data";
import { QUIZZES } from "./quizzes-data";
import { MOCK_PROJECTS } from "./projects-data";

// ─── Mapping slug tecnologia → categorie corsi e esercizi/quiz ───

const TECH_CATEGORY_MAP: Record<string, string[]> = {
  html:         ["html", "fondamentali"],
  css:          ["css"],
  javascript:   ["javascript", "fondamentali"],
  typescript:   ["typescript"],
  php:          ["php"],
  nodejs:       ["nodejs"],
  react:        ["react"],
  nextjs:       ["nextjs"],
  vuejs:        ["frontend-frameworks"],
  angular:      ["frontend-frameworks"],
  svelte:       ["frontend-frameworks"],
  express:      ["expressjs"],
  nestjs:       ["nodejs"],
  laravel:      ["php"],
  tailwindcss:  ["tailwindcss"],
  bootstrap:    ["css"],
  prisma:       ["database"],
  postgresql:   ["database"],
  mongodb:      ["database"],
  mysql:        ["database"],
  git:          ["git"],
  docker:       ["devops"],
};

// Mapping slug → nomi tecnologia usati negli esercizi/quiz/progetti
const TECH_NAME_MAP: Record<string, string[]> = {
  html:         ["HTML"],
  css:          ["CSS"],
  javascript:   ["JavaScript"],
  typescript:   ["TypeScript"],
  php:          ["PHP"],
  nodejs:       ["Node.js"],
  react:        ["React"],
  nextjs:       ["Next.js"],
  vuejs:        ["Vue.js"],
  angular:      ["Angular"],
  svelte:       ["Svelte"],
  express:      ["Express"],
  nestjs:       ["NestJS"],
  laravel:      ["Laravel", "PHP"],
  tailwindcss:  ["Tailwind CSS", "Tailwind"],
  bootstrap:    ["Bootstrap"],
  prisma:       ["Prisma"],
  postgresql:   ["PostgreSQL"],
  mongodb:      ["MongoDB"],
  mysql:        ["MySQL"],
  git:          ["Git"],
  docker:       ["Docker"],
};

// ─── Helper per aggregare dati reali ───

export function getCoursesForTech(slug: string) {
  const categories = TECH_CATEGORY_MAP[slug] || [];
  const names = TECH_NAME_MAP[slug] || [];
  return MOCK_COURSES.filter(
    (c) => categories.includes(c.category) || names.includes(c.technology)
  );
}

export function getExercisesForTech(slug: string) {
  const categories = TECH_CATEGORY_MAP[slug] || [];
  const names = TECH_NAME_MAP[slug] || [];
  return EXERCISES.filter(
    (e) => (e.category && categories.includes(e.category)) || names.includes(e.technology)
  );
}

export function getQuizzesForTech(slug: string) {
  const categories = TECH_CATEGORY_MAP[slug] || [];
  const names = TECH_NAME_MAP[slug] || [];
  return QUIZZES.filter(
    (q) => (q.category && categories.includes(q.category)) || names.includes(q.technology)
  );
}

export function getProjectsForTech(slug: string) {
  const categories = TECH_CATEGORY_MAP[slug] || [];
  const names = TECH_NAME_MAP[slug] || [];
  return MOCK_PROJECTS.filter(
    (p) => (p.category && categories.includes(p.category)) || p.stack.some((s) => names.includes(s))
  );
}

export function getTechStats(slug: string) {
  const courses = getCoursesForTech(slug);
  const exercises = getExercisesForTech(slug);
  const quizzes = getQuizzesForTech(slug);
  const projects = getProjectsForTech(slug);
  const totalLessons = courses.reduce((sum, c) => sum + c.lessons, 0);
  return { courses, exercises, quizzes, projects, totalLessons };
}

// ─── Contenuti panoramica specifici per ogni tecnologia ───

export interface TechOverview {
  intro: string;
  whyLearn: string[];
  whatYouLearn: string[];
  codeExample: string;
  resources: { title: string; url: string; type: string }[];
}

export const TECH_OVERVIEWS: Record<string, TechOverview> = {
  html: {
    intro: "HTML (HyperText Markup Language) è il linguaggio di markup fondamentale del web. Ogni pagina web che visiti è costruita su HTML. È il primo linguaggio che ogni sviluppatore web deve padroneggiare.",
    whyLearn: [
      "È la base di ogni sito e applicazione web",
      "Essenziale per SEO, accessibilità e web semantico",
      "I tag semantici HTML5 migliorano la struttura del codice",
      "Fondamentale per lavorare con qualsiasi framework frontend",
    ],
    whatYouLearn: [
      "Struttura del documento, tag semantici e attributi",
      "Form avanzati con validazione HTML5 nativa",
      "Accessibilità (ARIA) e best practices SEO",
      "API HTML5: Canvas, Geolocation, Web Storage, Drag & Drop",
      "Multimedia: audio, video e elementi interattivi",
    ],
    codeExample: `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>La mia prima pagina</title>
</head>
<body>
  <header>
    <nav aria-label="Menu principale">
      <a href="/">Home</a>
      <a href="/about">Chi siamo</a>
    </nav>
  </header>
  <main>
    <article>
      <h1>Benvenuto su StackForge</h1>
      <p>Impara lo sviluppo web moderno.</p>
    </article>
  </main>
  <footer>
    <p>&copy; 2026 StackForge</p>
  </footer>
</body>
</html>`,
    resources: [
      { title: "MDN Web Docs – HTML", url: "https://developer.mozilla.org/it/docs/Web/HTML", type: "Docs" },
      { title: "HTML Living Standard", url: "https://html.spec.whatwg.org/", type: "Specifica" },
      { title: "Web.dev Learn HTML", url: "https://web.dev/learn/html", type: "Tutorial" },
      { title: "HTML Validator W3C", url: "https://validator.w3.org/", type: "Tool" },
    ],
  },

  css: {
    intro: "CSS (Cascading Style Sheets) controlla l'aspetto visuale di ogni sito web. Da layout responsivi a animazioni fluide, CSS trasforma il markup HTML in esperienze utente accattivanti.",
    whyLearn: [
      "Indispensabile per creare layout moderni e responsivi",
      "Flexbox e Grid hanno rivoluzionato il design web",
      "Le animazioni CSS sostituiscono molte librerie JavaScript",
      "Custom Properties rendono il codice più mantenibile",
    ],
    whatYouLearn: [
      "Selettori, specificità, cascata e box model",
      "Flexbox e CSS Grid per layout complessi",
      "Animazioni, transizioni e transform 3D",
      "CSS Custom Properties (variabili) e @container queries",
      "Design responsive con media queries e unità moderne",
    ],
    codeExample: `.card {
  --radius: 1rem;

  display: grid;
  grid-template-rows: auto 1fr auto;
  border-radius: var(--radius);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgb(0 0 0 / 0.1);
}

/* Layout responsive senza media queries */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}`,
    resources: [
      { title: "MDN Web Docs – CSS", url: "https://developer.mozilla.org/it/docs/Web/CSS", type: "Docs" },
      { title: "CSS Tricks", url: "https://css-tricks.com/", type: "Blog" },
      { title: "Web.dev Learn CSS", url: "https://web.dev/learn/css", type: "Tutorial" },
      { title: "Can I Use", url: "https://caniuse.com/", type: "Tool" },
    ],
  },

  javascript: {
    intro: "JavaScript è il linguaggio di programmazione del web. Dall'interattività lato client alla logica server con Node.js, è il linguaggio più versatile e richiesto nel mercato dello sviluppo software.",
    whyLearn: [
      "Il linguaggio più utilizzato al mondo (Stack Overflow Survey)",
      "Full-stack: funziona sia frontend che backend",
      "Ecosistema enorme: React, Node.js, Next.js, Vue e centinaia di librerie",
      "Async/await e i Web Workers rendono possibile il multithreading",
    ],
    whatYouLearn: [
      "Variabili, tipi, operatori e strutture di controllo",
      "Funzioni, closure, scope chain e hoisting",
      "Manipolazione DOM, eventi e delegazione",
      "Programmazione asincrona: Promises, async/await, event loop",
      "ES6+: destructuring, spread, modules, generators, iterators",
    ],
    codeExample: `// Fetch dati da un'API con async/await
async function fetchUsers() {
  try {
    const response = await fetch('/api/users');
    if (!response.ok) throw new Error(\`HTTP \${response.status}\`);

    const users = await response.json();

    // Array methods per trasformare i dati
    const activeDevs = users
      .filter(user => user.isActive && user.role === 'developer')
      .map(({ name, skills }) => ({ name, skills }))
      .sort((a, b) => b.skills.length - a.skills.length);

    return activeDevs;
  } catch (error) {
    console.error('Errore nel fetch:', error);
    return [];
  }
}`,
    resources: [
      { title: "MDN Web Docs – JavaScript", url: "https://developer.mozilla.org/it/docs/Web/JavaScript", type: "Docs" },
      { title: "JavaScript.info", url: "https://javascript.info/", type: "Tutorial" },
      { title: "You Don't Know JS (libro)", url: "https://github.com/getify/You-Dont-Know-JS", type: "Libro" },
      { title: "ES6+ Features", url: "https://es6-features.org/", type: "Referenza" },
    ],
  },

  typescript: {
    intro: "TypeScript è un superset tipizzato di JavaScript creato da Microsoft. Aggiunge tipi statici, interfacce e strumenti avanzati che rendono il codice più sicuro, leggibile e mantenibile in progetti di qualsiasi dimensione.",
    whyLearn: [
      "Scopre errori in fase di compilazione, non a runtime",
      "IntelliSense completo in VS Code: autocompletamento e refactoring sicuri",
      "Standard de facto per React, Angular, Node.js e Next.js",
      "Generics e utility types permettono codice altamente riutilizzabile",
    ],
    whatYouLearn: [
      "Tipi base, interfacce, type alias e enumerazioni",
      "Generics e vincoli di tipo avanzati",
      "Utility types: Partial, Required, Pick, Omit, Record",
      "Type guards, discriminated unions e narrowing",
      "Mapped types, conditional types e template literal types",
    ],
    codeExample: `// Generics con vincoli per API type-safe
interface ApiResponse<T> {
  data: T;
  status: 'success' | 'error';
  timestamp: Date;
}

type User = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'editor';
};

// Funzione generica con type inference
async function fetchApi<T>(endpoint: string): Promise<ApiResponse<T>> {
  const res = await fetch(endpoint);
  const data: T = await res.json();
  return { data, status: 'success', timestamp: new Date() };
}

// Il tipo viene inferito automaticamente
const { data: user } = await fetchApi<User>('/api/users/1');
console.log(user.role); // TypeScript sa che è 'admin' | 'user' | 'editor'`,
    resources: [
      { title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/", type: "Docs" },
      { title: "TypeScript Playground", url: "https://www.typescriptlang.org/play", type: "Tool" },
      { title: "Total TypeScript", url: "https://www.totaltypescript.com/", type: "Tutorial" },
      { title: "Type Challenges", url: "https://github.com/type-challenges/type-challenges", type: "Esercizi" },
    ],
  },

  php: {
    intro: "PHP è uno dei linguaggi server-side più utilizzati al mondo, il motore dietro il 77% dei siti web inclusi WordPress, Facebook e Wikipedia. PHP 8.x ha introdotto JIT, fibers, enums e match expression.",
    whyLearn: [
      "Alimenta il 77% dei siti web (WordPress, Laravel, Drupal)",
      "PHP 8.x è moderno: JIT, named arguments, union types, fibers",
      "Laravel è uno dei framework backend più richiesti",
      "Community enorme e hosting economico ovunque",
    ],
    whatYouLearn: [
      "Sintassi, variabili, array associativi e funzioni",
      "OOP: classi, interfacce, traits e namespaces",
      "PDO e prepared statements per database sicuri",
      "Autenticazione, sessioni e sicurezza (CSRF, XSS)",
      "Framework Laravel: Eloquent, Blade, routing e middleware",
    ],
    codeExample: `<?php
// PHP 8.2 - Classe moderna con readonly properties
class User {
    public function __construct(
        public readonly string $name,
        public readonly string $email,
        private string $passwordHash,
    ) {}

    public static function create(string $name, string $email, string $password): self {
        return new self(
            name: $name,
            email: $email,
            passwordHash: password_hash($password, PASSWORD_BCRYPT),
        );
    }

    public function verifyPassword(string $password): bool {
        return password_verify($password, $this->passwordHash);
    }
}

$user = User::create('Mario', 'mario@example.com', 'SecureP@ss!');
echo match(true) {
    $user->verifyPassword('wrong') => 'Accesso negato',
    default => "Benvenuto, {$user->name}!",
};`,
    resources: [
      { title: "PHP.net Documentazione", url: "https://www.php.net/docs.php", type: "Docs" },
      { title: "Laravel Docs", url: "https://laravel.com/docs", type: "Framework" },
      { title: "PHP The Right Way", url: "https://phptherightway.com/", type: "Best Practices" },
      { title: "Packagist", url: "https://packagist.org/", type: "Pacchetti" },
    ],
  },

  nodejs: {
    intro: "Node.js è un runtime JavaScript basato sul motore V8 di Chrome. Permette di eseguire JavaScript lato server: API, microservizi, real-time apps e strumenti CLI. Il suo modello I/O non bloccante lo rende ideale per applicazioni ad alta concorrenza.",
    whyLearn: [
      "JavaScript full-stack: stesso linguaggio frontend e backend",
      "I/O non bloccante ideale per applicazioni real-time e API",
      "npm è il più grande registro di pacchetti al mondo",
      "Usato da Netflix, PayPal, Uber, LinkedIn e StackForge",
    ],
    whatYouLearn: [
      "Event loop, modulo system (CommonJS e ESM)",
      "Stream, buffer e gestione file system",
      "Creazione di server HTTP e API RESTful",
      "npm/pnpm: gestione dipendenze e scripting",
      "Worker Threads, child processes e clustering",
    ],
    codeExample: `import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

// Server HTTP con routing base
const server = createServer(async (req, res) => {
  const { method, url } = req;

  if (method === 'GET' && url === '/api/status') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'online',
      uptime: process.uptime(),
      memory: process.memoryUsage().heapUsed,
    }));
    return;
  }

  // Serve file statici
  try {
    const file = await readFile(\`./public\${url}\`);
    res.writeHead(200);
    res.end(file);
  } catch {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(3000, () => console.log('Server su http://localhost:3000'));`,
    resources: [
      { title: "Node.js Documentazione", url: "https://nodejs.org/docs/latest/api/", type: "Docs" },
      { title: "Node.js Design Patterns", url: "https://www.nodejsdesignpatterns.com/", type: "Libro" },
      { title: "npm Registry", url: "https://www.npmjs.com/", type: "Pacchetti" },
      { title: "Node.js Best Practices", url: "https://github.com/goldbergyoni/nodebestpractices", type: "Best Practices" },
    ],
  },

  react: {
    intro: "React è la libreria JavaScript più popolare per costruire interfacce utente. Creata da Meta, si basa su componenti riutilizzabili, Virtual DOM e un ecosistema vastissimo che include React Native per mobile.",
    whyLearn: [
      "La libreria UI più richiesta nel mercato del lavoro",
      "Componenti riutilizzabili e composizione elegante",
      "Hooks hanno rivoluzionato la gestione dello stato",
      "Ecosistema immenso: Next.js, React Native, Remix, Expo",
    ],
    whatYouLearn: [
      "Componenti, JSX, props e gestione stato con useState",
      "Hooks: useEffect, useMemo, useCallback, useRef",
      "Custom hooks e pattern di composizione avanzati",
      "Context API, Zustand e state management",
      "React Server Components e streaming SSR",
    ],
    codeExample: `import { useState, useMemo } from 'react';

interface Todo { id: number; text: string; done: boolean; }

export function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');

  const filtered = useMemo(
    () => todos.filter(t =>
      filter === 'all' ? true : filter === 'done' ? t.done : !t.done
    ),
    [todos, filter]
  );

  const addTodo = (text: string) =>
    setTodos(prev => [...prev, { id: Date.now(), text, done: false }]);

  const toggle = (id: number) =>
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));

  return (
    <div>
      <h2>{filtered.length} task {filter !== 'all' && filter}</h2>
      {filtered.map(todo => (
        <div key={todo.id} onClick={() => toggle(todo.id)}>
          {todo.done ? '✅' : '⬜'} {todo.text}
        </div>
      ))}
    </div>
  );
}`,
    resources: [
      { title: "React Docs (nuovo)", url: "https://react.dev/", type: "Docs" },
      { title: "React TypeScript Cheatsheet", url: "https://react-typescript-cheatsheet.netlify.app/", type: "Referenza" },
      { title: "Bulletproof React", url: "https://github.com/alan2207/bulletproof-react", type: "Architettura" },
      { title: "React Patterns", url: "https://reactpatterns.com/", type: "Pattern" },
    ],
  },

  nextjs: {
    intro: "Next.js è il framework React full-stack più popolare. Offre Server Components, routing file-based, SSR, SSG, ISR, middleware e API routes in un pacchetto pronto per la produzione.",
    whyLearn: [
      "Il framework React più usato in produzione",
      "Server Components riducono drasticamente il JavaScript inviato al client",
      "SEO ottimizzato con SSR e generazione statica",
      "Deploy istantaneo su Vercel con preview per ogni PR",
    ],
    whatYouLearn: [
      "App Router: layout, loading, error e routing dinamico",
      "Server vs Client Components e quando usarli",
      "Data fetching, caching e ISR (Incremental Static Regeneration)",
      "API Routes, middleware e autenticazione con NextAuth",
      "Ottimizzazione: Image, Font, Script e bundle analysis",
    ],
    codeExample: `// app/blog/[slug]/page.tsx — Server Component
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';

// Genera le pagine statiche al build time
export async function generateStaticParams() {
  const posts = await db.post.findMany({ select: { slug: true } });
  return posts.map(({ slug }) => ({ slug }));
}

// Revalida ogni 60 secondi (ISR)
export const revalidate = 60;

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await db.post.findUnique({ where: { slug } });

  if (!post) notFound();

  return (
    <article>
      <h1>{post.title}</h1>
      <time>{post.publishedAt.toLocaleDateString('it-IT')}</time>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}`,
    resources: [
      { title: "Next.js Documentazione", url: "https://nextjs.org/docs", type: "Docs" },
      { title: "Next.js Learn", url: "https://nextjs.org/learn", type: "Tutorial" },
      { title: "Vercel Templates", url: "https://vercel.com/templates/next.js", type: "Template" },
      { title: "Next.js GitHub", url: "https://github.com/vercel/next.js", type: "Open Source" },
    ],
  },

  vuejs: {
    intro: "Vue.js è un framework progressivo per costruire interfacce utente. Con la Composition API di Vue 3, Pinia per lo state management e Nuxt per il SSR, Vue offre un'esperienza di sviluppo elegante e intuitiva.",
    whyLearn: [
      "Curva di apprendimento dolce rispetto a React e Angular",
      "Composition API potente e flessibile come i React hooks",
      "Ecosystem completo: Vue Router, Pinia, Nuxt, Vuetify",
      "Template syntax intuitiva per principianti",
    ],
    whatYouLearn: [
      "Template, direttive (v-if, v-for, v-model) e reattività",
      "Composition API: ref, reactive, computed, watch",
      "Componenti, props, emit e slot avanzati",
      "Vue Router e navigazione programmatica",
      "Pinia: store, getters, actions e plugin",
    ],
    codeExample: `<script setup lang="ts">
import { ref, computed } from 'vue';

interface Task {
  id: number;
  text: string;
  done: boolean;
}

const tasks = ref<Task[]>([]);
const newTask = ref('');

const pending = computed(() => tasks.value.filter(t => !t.done));

function addTask() {
  if (!newTask.value.trim()) return;
  tasks.value.push({
    id: Date.now(),
    text: newTask.value,
    done: false,
  });
  newTask.value = '';
}

function toggle(id: number) {
  const task = tasks.value.find(t => t.id === id);
  if (task) task.done = !task.done;
}
</script>

<template>
  <div>
    <input v-model="newTask" @keyup.enter="addTask" placeholder="Nuova task..." />
    <p>{{ pending.length }} task in sospeso</p>
    <div v-for="task in tasks" :key="task.id" @click="toggle(task.id)">
      {{ task.done ? '✅' : '⬜' }} {{ task.text }}
    </div>
  </div>
</template>`,
    resources: [
      { title: "Vue.js Documentazione", url: "https://vuejs.org/", type: "Docs" },
      { title: "Vue.js Playground", url: "https://play.vuejs.org/", type: "Tool" },
      { title: "Nuxt.js (SSR)", url: "https://nuxt.com/", type: "Framework" },
      { title: "VueUse Composables", url: "https://vueuse.org/", type: "Libreria" },
    ],
  },

  angular: {
    intro: "Angular è una piattaforma completa per applicazioni enterprise creata da Google. Offre dependency injection, RxJS, TypeScript nativo, CLI potente e tutto il necessario per applicazioni su larga scala.",
    whyLearn: [
      "Standard per applicazioni enterprise e corporate",
      "TypeScript nativo con decoratori e dependency injection",
      "CLI genera componenti, servizi e moduli in secondi",
      "Richiesto da banche, assicurazioni e grandi aziende",
    ],
    whatYouLearn: [
      "Componenti, template syntax e data binding",
      "Servizi, dependency injection e lifecycle hooks",
      "RxJS: Observable, operatori e pattern reattivi",
      "Angular Router con lazy loading e guards",
      "Standalone Components e Signals (Angular 17+)",
    ],
    codeExample: `import { Component, signal, computed } from '@angular/core';

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

@Component({
  selector: 'app-todos',
  standalone: true,
  template: \`
    <h2>{{ pending().length }} task da completare</h2>
    @for (todo of todos(); track todo.id) {
      <div (click)="toggle(todo.id)">
        {{ todo.done ? '✅' : '⬜' }} {{ todo.text }}
      </div>
    }
  \`,
})
export class TodosComponent {
  todos = signal<Todo[]>([
    { id: 1, text: 'Imparare Angular Signals', done: false },
    { id: 2, text: 'Creare un componente', done: true },
  ]);

  pending = computed(() => this.todos().filter(t => !t.done));

  toggle(id: number) {
    this.todos.update(todos =>
      todos.map(t => t.id === id ? { ...t, done: !t.done } : t)
    );
  }
}`,
    resources: [
      { title: "Angular Documentazione", url: "https://angular.dev/", type: "Docs" },
      { title: "Angular CLI", url: "https://angular.dev/tools/cli", type: "Tool" },
      { title: "RxJS Docs", url: "https://rxjs.dev/", type: "Libreria" },
      { title: "Angular Material", url: "https://material.angular.io/", type: "UI Kit" },
    ],
  },

  svelte: {
    intro: "Svelte è un compilatore che trasforma i componenti in codice JavaScript vanilla efficiente. Niente Virtual DOM: il codice generato aggiorna il DOM direttamente, risultando in app più veloci e leggere.",
    whyLearn: [
      "Il framework più amato dagli sviluppatori (Stack Overflow Survey)",
      "Niente Virtual DOM: performance native",
      "Sintassi minimalista e intuitiva",
      "SvelteKit offre SSR, routing e deployment integrati",
    ],
    whatYouLearn: [
      "Sintassi reattiva con assegnamenti: $: derivato",
      "Componenti, props, slot e lifecycle",
      "Store per state management reattivo",
      "SvelteKit: routing, layout e form actions",
      "Svelte 5 Runes: $state, $derived, $effect",
    ],
    codeExample: `<script lang="ts">
  let count = $state(0);
  let doubled = $derived(count * 2);

  function increment() {
    count++;
  }

  $effect(() => {
    console.log(\`Il contatore è: \${count}\`);
  });
</script>

<button onclick={increment}>
  Cliccato {count} volte (doppio: {doubled})
</button>

<style>
  button {
    padding: 0.75rem 1.5rem;
    border-radius: 0.5rem;
    background: #ff3e00;
    color: white;
    font-weight: bold;
  }
</style>`,
    resources: [
      { title: "Svelte Documentazione", url: "https://svelte.dev/docs", type: "Docs" },
      { title: "Svelte Tutorial", url: "https://svelte.dev/tutorial", type: "Tutorial" },
      { title: "SvelteKit", url: "https://svelte.dev/docs/kit", type: "Framework" },
      { title: "Svelte REPL", url: "https://svelte.dev/playground", type: "Tool" },
    ],
  },

  express: {
    intro: "Express.js è il framework backend minimalista più usato per Node.js. Con il suo sistema di middleware flessibile, è la base di migliaia di API e applicazioni web in produzione.",
    whyLearn: [
      "Il framework Node.js backend più popolare",
      "Sistema middleware componibile e flessibile",
      "Base di NestJS, Sails e molti altri framework",
      "Ideale per API REST, GraphQL e microservizi",
    ],
    whatYouLearn: [
      "Routing, parametri e query string",
      "Middleware: parsing, autenticazione, logging, CORS",
      "Error handling centralizzato",
      "Router modulari e architettura scalabile",
      "Integrazione con database (Prisma, Mongoose, Knex)",
    ],
    codeExample: `import express from 'express';

const app = express();
app.use(express.json());

// Middleware di logging
app.use((req, res, next) => {
  console.log(\`\${req.method} \${req.url}\`);
  next();
});

// Router modulare
const userRouter = express.Router();

userRouter.get('/', async (req, res) => {
  const users = await db.user.findMany();
  res.json(users);
});

userRouter.post('/', async (req, res) => {
  const { name, email } = req.body;
  const user = await db.user.create({ data: { name, email } });
  res.status(201).json(user);
});

app.use('/api/users', userRouter);

// Error handler centralizzato
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Errore interno del server' });
});

app.listen(3000);`,
    resources: [
      { title: "Express.js Docs", url: "https://expressjs.com/", type: "Docs" },
      { title: "Express Best Practices", url: "https://expressjs.com/en/advanced/best-practice-security.html", type: "Sicurezza" },
      { title: "Node.js Best Practices", url: "https://github.com/goldbergyoni/nodebestpractices", type: "Best Practices" },
      { title: "Helmet.js", url: "https://helmetjs.github.io/", type: "Middleware" },
    ],
  },

  nestjs: {
    intro: "NestJS è un framework Node.js enterprise-ready ispirato ad Angular. Offre architettura modulare, dependency injection, decoratori e supporto nativo per TypeScript, GraphQL e microservizi.",
    whyLearn: [
      "Architettura solida per applicazioni enterprise",
      "Dependency injection e decoratori come Angular",
      "Supporta REST, GraphQL, WebSocket e microservizi",
      "Testing integrato e documentazione eccellente",
    ],
    whatYouLearn: [
      "Moduli, controller, servizi e providers",
      "Dependency injection e lifecycle hooks",
      "Guards, interceptors, pipes e filters",
      "Integrazione con TypeORM/Prisma e database",
      "Microservizi, code queues e WebSocket",
    ],
    codeExample: `import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from '../auth/auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @UseGuards(AuthGuard)
  findAll() {
    return this.usersService.findAll();
  }

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }
}`,
    resources: [
      { title: "NestJS Docs", url: "https://docs.nestjs.com/", type: "Docs" },
      { title: "NestJS Courses", url: "https://courses.nestjs.com/", type: "Tutorial" },
      { title: "NestJS CLI", url: "https://docs.nestjs.com/cli/overview", type: "Tool" },
      { title: "NestJS GitHub", url: "https://github.com/nestjs/nest", type: "Open Source" },
    ],
  },

  laravel: {
    intro: "Laravel è il framework PHP più elegante e potente. Con Eloquent ORM, Blade template engine, sistema di autenticazione integrato e un ecosistema vasto (Forge, Vapor, Nova), è la scelta top per applicazioni PHP.",
    whyLearn: [
      "Il framework PHP più popolare e richiesto",
      "Eloquent ORM rende il lavoro con i database un piacere",
      "Ecosistema completo: auth, mail, queue, storage",
      "Community enorme e Laravel Forge per deploy facili",
    ],
    whatYouLearn: [
      "Routing, controller e middleware",
      "Eloquent ORM: relazioni, scope e query builder",
      "Blade template engine e componenti",
      "Autenticazione, autorizzazione e policy",
      "Testing con PHPUnit e Laravel Dusk",
    ],
    codeExample: `<?php
// app/Http/Controllers/PostController.php

class PostController extends Controller
{
    public function index()
    {
        $posts = Post::with('author')
            ->published()
            ->latest()
            ->paginate(10);

        return view('posts.index', compact('posts'));
    }

    public function store(StorePostRequest $request)
    {
        $post = auth()->user()->posts()->create(
            $request->validated()
        );

        return redirect()
            ->route('posts.show', $post)
            ->with('success', 'Post pubblicato!');
    }
}`,
    resources: [
      { title: "Laravel Documentazione", url: "https://laravel.com/docs", type: "Docs" },
      { title: "Laracasts", url: "https://laracasts.com/", type: "Video Tutorial" },
      { title: "Laravel News", url: "https://laravel-news.com/", type: "Blog" },
      { title: "Packagist (Laravel)", url: "https://packagist.org/?query=laravel", type: "Pacchetti" },
    ],
  },

  tailwindcss: {
    intro: "Tailwind CSS è un framework CSS utility-first che permette di costruire design personalizzati direttamente nell'HTML. Niente più classi generiche: ogni utility fa una cosa sola, combinandosi per creare qualsiasi layout.",
    whyLearn: [
      "Il framework CSS in più rapida crescita",
      "Design system consistente con il file di configurazione",
      "Performance: purge automatico del CSS non usato",
      "Perfetto con React, Vue e ogni framework component-based",
    ],
    whatYouLearn: [
      "Classi utility: spacing, colori, tipografia, layout",
      "Responsive design con breakpoint prefix (sm:, md:, lg:)",
      "Dark mode e stati interattivi (hover:, focus:, group-)",
      "Customizzazione: colori, font, spacing nel config",
      "@apply per classi riutilizzabili e plugin custom",
    ],
    codeExample: `<!-- Card component con Tailwind CSS -->
<div class="group relative overflow-hidden rounded-2xl
            bg-white shadow-md transition-all duration-300
            hover:shadow-xl hover:-translate-y-1
            dark:bg-gray-800">

  <img src="/cover.jpg" alt="Cover"
       class="h-48 w-full object-cover transition-transform
              duration-500 group-hover:scale-105" />

  <div class="p-6">
    <span class="inline-block rounded-full bg-blue-100 px-3 py-1
                 text-xs font-medium text-blue-800
                 dark:bg-blue-900 dark:text-blue-200">
      React
    </span>

    <h3 class="mt-3 text-lg font-bold text-gray-900
               dark:text-white">
      Dashboard Admin
    </h3>

    <p class="mt-2 text-sm text-gray-500 line-clamp-2
              dark:text-gray-400">
      Costruisci una dashboard con grafici, tabelle e dark mode.
    </p>

    <button class="mt-4 w-full rounded-xl bg-gradient-to-r
                    from-blue-500 to-purple-600 px-4 py-2.5
                    text-sm font-medium text-white
                    transition-opacity hover:opacity-90">
      Inizia progetto →
    </button>
  </div>
</div>`,
    resources: [
      { title: "Tailwind CSS Docs", url: "https://tailwindcss.com/docs", type: "Docs" },
      { title: "Tailwind UI", url: "https://tailwindui.com/", type: "Componenti" },
      { title: "Headless UI", url: "https://headlessui.com/", type: "Libreria" },
      { title: "Tailwind Play", url: "https://play.tailwindcss.com/", type: "Tool" },
    ],
  },

  bootstrap: {
    intro: "Bootstrap è il framework CSS più conosciuto al mondo. Con componenti pronti all'uso, grid system a 12 colonne e un sistema di temi personalizzabile, permette di creare siti responsive in tempi record.",
    whyLearn: [
      "Il framework CSS più popolare al mondo (milioni di siti)",
      "Componenti pronti: navbar, card, modal, form, tab",
      "Grid system a 12 colonne affidabile e collaudato",
      "Perfetto per prototipi rapidi e admin dashboard",
    ],
    whatYouLearn: [
      "Grid system responsive a 12 colonne",
      "Componenti UI: navbar, card, modal, accordion",
      "Utility classes per spacing, colori, display",
      "Personalizzazione con Sass variables",
      "Bootstrap 5: senza jQuery, CSS custom properties",
    ],
    codeExample: `<!-- Card Bootstrap 5 responsive -->
<div class="container py-5">
  <div class="row g-4">
    <div class="col-md-6 col-lg-4">
      <div class="card h-100 shadow-sm">
        <img src="/cover.jpg" class="card-img-top" alt="...">
        <div class="card-body">
          <span class="badge bg-primary">React</span>
          <h5 class="card-title mt-2">Dashboard Admin</h5>
          <p class="card-text text-muted">
            Costruisci una dashboard completa con grafici e tabelle.
          </p>
        </div>
        <div class="card-footer bg-transparent border-0">
          <button class="btn btn-primary w-100">
            Inizia progetto
          </button>
        </div>
      </div>
    </div>
  </div>
</div>`,
    resources: [
      { title: "Bootstrap Docs", url: "https://getbootstrap.com/docs/", type: "Docs" },
      { title: "Bootstrap Icons", url: "https://icons.getbootstrap.com/", type: "Icone" },
      { title: "Bootstrap Themes", url: "https://themes.getbootstrap.com/", type: "Temi" },
      { title: "Bootstrap Examples", url: "https://getbootstrap.com/docs/5.3/examples/", type: "Esempi" },
    ],
  },

  prisma: {
    intro: "Prisma è l'ORM moderno per TypeScript e Node.js. Con il suo schema dichiarativo, query type-safe, migrations automatiche e Prisma Studio, rende il lavoro con i database un'esperienza piacevole e sicura.",
    whyLearn: [
      "Query 100% type-safe: errori catturati in fase di compilazione",
      "Auto-completamento completo dal tuo schema database",
      "Migrations automatiche con prisma migrate",
      "Supporta PostgreSQL, MySQL, SQLite, MongoDB e SQL Server",
    ],
    whatYouLearn: [
      "Schema Prisma: modelli, relazioni e validazione",
      "CRUD operations con Prisma Client type-safe",
      "Relazioni: one-to-one, one-to-many, many-to-many",
      "Migrations, seeding e Prisma Studio",
      "Query avanzate: aggregazioni, transazioni e raw SQL",
    ],
    codeExample: `// prisma/schema.prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String
  posts     Post[]
  createdAt DateTime @default(now())
}

model Post {
  id        String   @id @default(cuid())
  title     String
  content   String?
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id])
  authorId  String
}

// Uso nel codice TypeScript
const userWithPosts = await prisma.user.findUnique({
  where: { email: 'mario@example.com' },
  include: {
    posts: {
      where: { published: true },
      orderBy: { createdAt: 'desc' },
    },
  },
});
// userWithPosts è completamente tipizzato! ✅`,
    resources: [
      { title: "Prisma Documentazione", url: "https://www.prisma.io/docs", type: "Docs" },
      { title: "Prisma Playground", url: "https://playground.prisma.io/", type: "Tool" },
      { title: "Prisma Examples", url: "https://github.com/prisma/prisma-examples", type: "Esempi" },
      { title: "Prisma Data Platform", url: "https://www.prisma.io/data-platform", type: "Piattaforma" },
    ],
  },

  postgresql: {
    intro: "PostgreSQL è il database relazionale open source più avanzato al mondo. Con supporto per JSON, full-text search, estensioni custom e conformità ACID, è la scelta professionale per applicazioni di ogni scala.",
    whyLearn: [
      "Il database relazionale più avanzato e affidabile",
      "JSON/JSONB per dati semi-strutturati senza NoSQL",
      "Estensioni: PostGIS, pgvector (AI/ML), pg_cron",
      "Usato da Instagram, Spotify, Uber e StackForge",
    ],
    whatYouLearn: [
      "SQL avanzato: JOIN, subquery, CTE e window functions",
      "Indici, performance tuning e EXPLAIN ANALYZE",
      "Transazioni ACID, isolation levels e lock",
      "JSONB, array, full-text search e tipi custom",
      "Backup, replicazione e alta disponibilità",
    ],
    codeExample: `-- CTE (Common Table Expression) per analytics
WITH monthly_signups AS (
  SELECT
    DATE_TRUNC('month', created_at) AS month,
    COUNT(*) AS new_users
  FROM users
  WHERE created_at >= NOW() - INTERVAL '12 months'
  GROUP BY month
),
monthly_revenue AS (
  SELECT
    DATE_TRUNC('month', paid_at) AS month,
    SUM(amount) AS revenue
  FROM payments
  WHERE paid_at >= NOW() - INTERVAL '12 months'
  GROUP BY month
)
SELECT
  s.month,
  s.new_users,
  r.revenue,
  ROUND(r.revenue / NULLIF(s.new_users, 0), 2) AS revenue_per_user
FROM monthly_signups s
LEFT JOIN monthly_revenue r ON s.month = r.month
ORDER BY s.month DESC;`,
    resources: [
      { title: "PostgreSQL Docs", url: "https://www.postgresql.org/docs/", type: "Docs" },
      { title: "PostgreSQL Tutorial", url: "https://www.postgresqltutorial.com/", type: "Tutorial" },
      { title: "pgExercises", url: "https://pgexercises.com/", type: "Esercizi" },
      { title: "Supabase (PostgreSQL)", url: "https://supabase.com/", type: "BaaS" },
    ],
  },

  mongodb: {
    intro: "MongoDB è il database NoSQL documentale più popolare. Con il suo modello a documenti JSON-like (BSON), schema flessibile e aggregation pipeline potente, è ideale per dati non strutturati e applicazioni agili.",
    whyLearn: [
      "Il database NoSQL più utilizzato",
      "Schema flessibile: adatto a prototipi rapidi e dati variabili",
      "Aggregation Pipeline per analytics complesse",
      "Atlas: cloud database gestito con free tier generoso",
    ],
    whatYouLearn: [
      "Documenti BSON, collection e operazioni CRUD",
      "Query operators, proiezioni e sort",
      "Aggregation Pipeline: $match, $group, $lookup, $unwind",
      "Indici, replica set e sharding",
      "Schema design: embedding vs referencing",
    ],
    codeExample: `// Aggregation Pipeline - Analytics utenti
db.orders.aggregate([
  // Filtra ordini dell'ultimo mese
  { $match: {
    createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }
  }},

  // Join con la collection users
  { $lookup: {
    from: 'users',
    localField: 'userId',
    foreignField: '_id',
    as: 'user'
  }},
  { $unwind: '$user' },

  // Raggruppa per utente
  { $group: {
    _id: '$user._id',
    name: { $first: '$user.name' },
    totalOrders: { $sum: 1 },
    totalSpent: { $sum: '$total' },
    avgOrder: { $avg: '$total' }
  }},

  // Ordina per spesa totale
  { $sort: { totalSpent: -1 } },
  { $limit: 10 }
]);`,
    resources: [
      { title: "MongoDB Docs", url: "https://www.mongodb.com/docs/", type: "Docs" },
      { title: "MongoDB University", url: "https://university.mongodb.com/", type: "Tutorial" },
      { title: "MongoDB Atlas", url: "https://www.mongodb.com/atlas", type: "Cloud" },
      { title: "Mongoose (ODM)", url: "https://mongoosejs.com/", type: "Libreria" },
    ],
  },

  mysql: {
    intro: "MySQL è il database relazionale open source più diffuso al mondo. Affidabile, veloce e ben documentato, è il database dietro WordPress, Facebook e milioni di applicazioni web.",
    whyLearn: [
      "Il database più utilizzato per applicazioni web",
      "Hosting disponibile praticamente ovunque",
      "Perfetta integrazione con PHP, Node.js e Python",
      "MySQL 8.0: window functions, CTE e JSON support",
    ],
    whatYouLearn: [
      "SQL: SELECT, INSERT, UPDATE, DELETE e JOIN",
      "Progettazione schema e normalizzazione",
      "Indici, chiavi e ottimizzazione query",
      "Stored procedure, trigger e viste",
      "Sicurezza: utenti, permessi e prepared statements",
    ],
    codeExample: `-- Esempio completo con JOIN e subquery
SELECT
  u.name,
  u.email,
  COUNT(o.id) AS total_orders,
  COALESCE(SUM(o.total), 0) AS total_spent,
  (
    SELECT p.name
    FROM order_items oi
    JOIN products p ON p.id = oi.product_id
    WHERE oi.order_id IN (SELECT id FROM orders WHERE user_id = u.id)
    GROUP BY p.id
    ORDER BY COUNT(*) DESC
    LIMIT 1
  ) AS favorite_product
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE u.created_at >= '2025-01-01'
GROUP BY u.id
HAVING total_orders > 0
ORDER BY total_spent DESC
LIMIT 20;`,
    resources: [
      { title: "MySQL Docs", url: "https://dev.mysql.com/doc/", type: "Docs" },
      { title: "MySQL Tutorial", url: "https://www.mysqltutorial.org/", type: "Tutorial" },
      { title: "PlanetScale", url: "https://planetscale.com/", type: "Cloud" },
      { title: "phpMyAdmin", url: "https://www.phpmyadmin.net/", type: "Tool" },
    ],
  },

  git: {
    intro: "Git è il sistema di version control distribuito usato da praticamente ogni sviluppatore. Traccia ogni modifica, permette di collaborare in team e di gestire branch multipli per feature, bugfix e release.",
    whyLearn: [
      "Indispensabile: il 99% dei team usa Git",
      "Branching e merging per lavorare in parallelo",
      "GitHub/GitLab: code review, CI/CD e collaborazione",
      "Skill richiesta in ogni colloquio tecnico",
    ],
    whatYouLearn: [
      "Init, add, commit, push, pull e clone",
      "Branching, merging, rebasing e cherry-pick",
      "Risoluzione conflitti e strategie di merge",
      "Git flow, trunk-based development e workflow aziendali",
      "GitHub: PR, code review, Actions e collaborazione",
    ],
    codeExample: `# Workflow Git professionale

# Crea un branch per la feature
git checkout -b feature/user-auth

# Lavora sulla feature con commit atomici
git add src/auth/
git commit -m "feat: add login form component"

git add src/api/auth.ts
git commit -m "feat: implement JWT authentication"

git add tests/auth.test.ts
git commit -m "test: add auth integration tests"

# Aggiorna il branch con le ultime modifiche di main
git fetch origin
git rebase origin/main

# Pusha e crea la Pull Request
git push -u origin feature/user-auth

# Dopo l'approvazione, merge squash su main
git checkout main
git merge --squash feature/user-auth
git commit -m "feat: complete user authentication system"
git push origin main`,
    resources: [
      { title: "Pro Git Book", url: "https://git-scm.com/book/it/v2", type: "Libro" },
      { title: "Git Cheat Sheet", url: "https://education.github.com/git-cheat-sheet-education.pdf", type: "Referenza" },
      { title: "Learn Git Branching", url: "https://learngitbranching.js.org/", type: "Tool Interattivo" },
      { title: "GitHub Docs", url: "https://docs.github.com/", type: "Docs" },
    ],
  },

  docker: {
    intro: "Docker permette di impacchettare applicazioni con tutte le loro dipendenze in container isolati e riproducibili. Dalla development alla produzione: stesso ambiente, zero sorprese.",
    whyLearn: [
      "Standard per il deployment di applicazioni moderne",
      "Dev environment riproducibile: funziona su ogni macchina",
      "Docker Compose orchestra database, cache e servizi",
      "Base per Kubernetes e infrastruttura cloud-native",
    ],
    whatYouLearn: [
      "Immagini, container, volumi e network",
      "Dockerfile: build multi-stage e ottimizzazione",
      "Docker Compose per ambienti multi-container",
      "CI/CD con GitHub Actions e Docker",
      "Best practices: sicurezza, layer caching, .dockerignore",
    ],
    codeExample: `# Dockerfile multi-stage per app Next.js
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable pnpm && pnpm install --frozen-lockfile

FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# Copia solo il necessario
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

EXPOSE 3000
CMD ["node", "server.js"]

# docker-compose.yml
# services:
#   app:
#     build: .
#     ports: ["3000:3000"]
#   db:
#     image: postgres:16-alpine
#     environment:
#       POSTGRES_DB: stackforge`,
    resources: [
      { title: "Docker Docs", url: "https://docs.docker.com/", type: "Docs" },
      { title: "Docker Hub", url: "https://hub.docker.com/", type: "Registry" },
      { title: "Docker Compose Docs", url: "https://docs.docker.com/compose/", type: "Docs" },
      { title: "Play with Docker", url: "https://labs.play-with-docker.com/", type: "Lab" },
    ],
  },
};

// Fallback per tecnologie senza overview dedicato
export function getTechOverview(slug: string, techName: string): TechOverview {
  return TECH_OVERVIEWS[slug] || {
    intro: `${techName} è una delle tecnologie fondamentali per lo sviluppo web moderno. In questa sezione troverai tutto ciò che ti serve per padroneggiare ${techName}, dai concetti base alle tecniche avanzate.`,
    whyLearn: [
      "Ampiamente utilizzato nel settore professionale",
      "Community attiva e documentazione eccellente",
      "Richiesto dalla maggior parte delle aziende tech",
      "Base solida per tecnologie più avanzate",
    ],
    whatYouLearn: [
      "Fondamenti e sintassi base",
      "Pattern e best practices",
      "Gestione di progetti reali",
      "Errori comuni e come evitarli",
      `Strumenti dell'ecosistema ${techName}`,
    ],
    codeExample: `// Esempio di codice ${techName}\nconsole.log('Imparando ${techName}!');`,
    resources: [
      { title: `Documentazione ufficiale ${techName}`, url: "#", type: "Docs" },
      { title: "Tutorial interattivo", url: "#", type: "Tutorial" },
      { title: "Community", url: "#", type: "Community" },
      { title: "Cheatsheet", url: "#", type: "Referenza" },
    ],
  };
}
