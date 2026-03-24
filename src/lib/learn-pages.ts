import {
  BookOpen,
  Cpu,
  GitBranch,
  Rocket,
  Terminal,
} from "lucide-react";
import { MOCK_COURSES, MOCK_PROJECTS, TECHNOLOGIES } from "@/lib/constants";

export const learnPages = {
  courses: {
    badge: "Catalogo pubblico",
    title: "Percorsi strutturati per imparare con ordine",
    description:
      "Una panoramica del catalogo StackForge: corsi guidati, progressione per livello e uno stack completo per crescere da zero a full stack developer.",
    icon: BookOpen,
    gradient: "from-primary/20 via-cyan-500/10 to-transparent",
    stats: [
      { value: String(MOCK_COURSES.length), label: "Corsi disponibili" },
      { value: "22", label: "Categorie" },
      { value: "Beginner to Advanced", label: "Livelli" },
    ],
    bullets: [
      "Corsi pensati per accompagnarti da basi solide a workflow professionali.",
      "Moduli, lezioni e progressione chiara senza dispersione tra argomenti scollegati.",
      "Un catalogo che copre frontend, backend, database, tooling e deploy.",
    ],
    items: MOCK_COURSES.filter((course) => course.featured).slice(0, 4).map((course) => ({
      title: course.title,
      description: course.excerpt,
      meta: `${course.technology} • ${course.modules} moduli`,
    })),
    appHref: "/courses",
    appLabel: "Apri catalogo completo",
  },
  roadmap: {
    badge: "Percorso pubblico",
    title: "Una roadmap che ti dice sempre il prossimo passo utile",
    description:
      "StackForge organizza lo studio in step progressivi, così smetti di saltare da tutorial casuali a concetti avanzati senza contesto.",
    icon: GitBranch,
    gradient: "from-cyan-500/18 via-sky-500/10 to-transparent",
    stats: [
      { value: "12", label: "Sezioni guida" },
      { value: "Step-by-step", label: "Approccio" },
      { value: "Live progress", label: "Tracking" },
    ],
    bullets: [
      "Progressione chiara tra fondamentali, frontend, backend, database e deploy.",
      "Milestone visive che aiutano a capire dove sei e cosa viene dopo.",
      "Un percorso progettato per ridurre confusione e studio dispersivo.",
    ],
    items: [
      { title: "Fondamenti", description: "HTML, CSS, JavaScript e logica di base per partire bene.", meta: "Start" },
      { title: "Frontend moderno", description: "React, componenti, state e architetture UI più solide.", meta: "Build UI" },
      { title: "Backend e API", description: "Node.js, autenticazione, CRUD, database e route handler.", meta: "Server" },
      { title: "Deploy e workflow", description: "Git, CI/CD, Docker e setup da progetto reale.", meta: "Ship" },
    ],
    appHref: "/roadmap",
    appLabel: "Apri la roadmap",
  },
  technologies: {
    badge: "Stack pubblico",
    title: "Tecnologie collegate tra loro, non elencate a caso",
    description:
      "Esplora lo stack supportato da StackForge e capisci come frontend, backend, database e tooling si incastrano in un percorso coerente.",
    icon: Cpu,
    gradient: "from-fuchsia-500/18 via-primary/10 to-transparent",
    stats: [
      { value: String(TECHNOLOGIES.length), label: "Tecnologie" },
      { value: "Frontend + Backend", label: "Focus" },
      { value: "Learning map", label: "Approccio" },
    ],
    bullets: [
      "Tecnologie presentate nel contesto giusto, non come schede isolate.",
      "Un ecosistema che connette strumenti, framework e database reali.",
      "Perfetto per capire non solo cosa studiare, ma come collegare i pezzi.",
    ],
    items: TECHNOLOGIES.slice(0, 4).map((tech) => ({
      title: tech.name,
      description: tech.description,
      meta: tech.type.replaceAll("_", " "),
    })),
    appHref: "/technologies",
    appLabel: "Esplora le tecnologie",
  },
  exercises: {
    badge: "Practice preview",
    title: "Esercizi pensati per trasformare teoria in memoria operativa",
    description:
      "La pratica in StackForge non è solo ripetizione: è allenamento guidato su logica, debugging e pattern reali del lavoro quotidiano.",
    icon: Terminal,
    gradient: "from-emerald-500/18 via-cyan-500/10 to-transparent",
    stats: [
      { value: "Hands-on", label: "Approccio" },
      { value: "Daily rhythm", label: "Costanza" },
      { value: "Feedback", label: "Immediato" },
    ],
    bullets: [
      "Sfide operative per consolidare ciò che hai appena studiato.",
      "Allenamento costante su problemi reali, non esercizi scolastici astratti.",
      "Un modo concreto per trasformare nozioni in sicurezza esecutiva.",
    ],
    items: [
      { title: "Debugging guidato", description: "Capisci dove il codice rompe e come rimetterlo in piedi con metodo.", meta: "Problem solving" },
      { title: "Pattern ricorrenti", description: "Alleni i blocchi logici che tornano spesso nei progetti reali.", meta: "Core practice" },
      { title: "Streak e continuità", description: "Mantieni ritmo e memoria attiva senza perdere il filo dello studio.", meta: "Consistency" },
      { title: "Feedback rapido", description: "Sai subito cosa funziona e cosa va ripassato meglio.", meta: "Feedback" },
    ],
    appHref: "/exercises",
    appLabel: "Apri gli esercizi",
  },
  projects: {
    badge: "Portfolio preview",
    title: "Progetti reali per costruire competenze raccontabili",
    description:
      "Non solo feature isolate: dashboard, auth, CRUD, UI responsive e workflow completi per portare il tuo studio dentro un portfolio vero.",
    icon: Rocket,
    gradient: "from-orange-500/18 via-fuchsia-500/10 to-transparent",
    stats: [
      { value: String(MOCK_PROJECTS.length), label: "Progetti" },
      { value: "Portfolio-ready", label: "Output" },
      { value: "Real workflow", label: "Contesto" },
    ],
    bullets: [
      "Progetti pensati per simulare problemi reali di prodotto.",
      "Output utili da raccontare in colloquio o mostrare nel portfolio.",
      "Un ponte concreto tra studio, pratica e credibilità professionale.",
    ],
    items: MOCK_PROJECTS.slice(0, 4).map((project) => ({
      title: project.title,
      description: project.description,
      meta: `${project.difficulty} • ${project.stack.join(" / ")}`,
    })),
    appHref: "/projects",
    appLabel: "Apri i progetti",
  },
} as const;
