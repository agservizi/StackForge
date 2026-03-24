"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, Play, Star, Users, BookOpen, Code2, ChevronRight,
  CheckCircle2, X, Zap, Sparkles, Trophy, TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  FEATURES, TECHNOLOGIES, MOCK_COURSES, TESTIMONIALS, FAQ_ITEMS, MOCK_STATS, LEVELS, TECH_TYPES,
} from "@/lib/constants";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.5 },
};

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const HERO_FLOATING_TAGS = [
  { label: "const career = 'full-stack';", className: "left-[6%] top-[16%]" },
  { label: "npm run build-future", className: "right-[8%] top-[22%]" },
  { label: "<Route path='/career' />", className: "left-[22%] top-[60%]" },
  { label: "git commit -m 'ship it'", className: "right-[12%] bottom-[22%]" },
];

const HERO_TERMINAL_LINES = [
  { prompt: "$", text: "stackforge init career-path", tone: "text-cyan-300" },
  { prompt: ">", text: "loading HTML, CSS, JavaScript, React...", tone: "text-slate-300" },
  { prompt: "+", text: "projects: realtime dashboard, auth, APIs", tone: "text-fuchsia-300" },
  { prompt: "#", text: "status: compiling your future", tone: "text-emerald-300" },
];

const FEATURE_DETAILS: Record<string, { eyebrow: string; bullets: string[]; accent: string }> = {
  "Percorsi Guidati": {
    eyebrow: "Roadmap Engine",
    bullets: [
      "Sequenze di studio costruite per evitare salti confusi tra concetti base e stack avanzati.",
      "Step progressivi con milestone visive, prerequisiti chiari e punti di sblocco intelligenti.",
      "Un'esperienza pensata per darti sempre il prossimo passo utile, non una libreria infinita da navigare.",
    ],
    accent: "from-cyan-400/25 via-primary/15 to-transparent",
  },
  "Esercizi Pratici": {
    eyebrow: "Hands-on Lab",
    bullets: [
      "Sfide operative che trasformano la teoria in gesti concreti da developer.",
      "Allenamento su logica, debugging e pattern ricorrenti del lavoro quotidiano.",
      "Ideale per consolidare velocemente ciò che hai appena studiato senza perdere ritmo.",
    ],
    accent: "from-emerald-400/20 via-cyan-400/12 to-transparent",
  },
  "Progetti Reali": {
    eyebrow: "Portfolio Builder",
    bullets: [
      "Esperienze complete in stile prodotto: dashboard, auth, CRUD, deploy e UI responsive.",
      "Ogni progetto spinge verso un output raccontabile in colloquio e riutilizzabile nel portfolio.",
      "Un ponte diretto tra apprendimento e credibilità professionale.",
    ],
    accent: "from-fuchsia-500/20 via-primary/15 to-transparent",
  },
  "Quiz Interattivi": {
    eyebrow: "Instant Feedback",
    bullets: [
      "Verifiche rapide con risposte immediate per capire dove sei forte e dove ripassare.",
      "Perfetti per memorizzare concetti, terminologia e differenze tra tecnologie simili.",
      "Un controllo continuo del livello, non un esame isolato a fine corso.",
    ],
    accent: "from-amber-400/20 via-fuchsia-500/12 to-transparent",
  },
  "Progressi Tracciati": {
    eyebrow: "Live Analytics",
    bullets: [
      "Statistiche leggibili su avanzamento, streak e aree in crescita.",
      "Più visibilità sul percorso significa più costanza e meno dispersione.",
      "Il tuo apprendimento smette di essere astratto e diventa misurabile.",
    ],
    accent: "from-primary/20 via-cyan-400/12 to-transparent",
  },
  "Contenuti Premium": {
    eyebrow: "Curated Content",
    bullets: [
      "Materiale selezionato per qualità, ordine logico e rilevanza pratica.",
      "Meno rumore, più chiarezza: ogni contenuto ha un ruolo preciso nel percorso.",
      "Progettato per chi vuole studiare bene, non solo accumulare nozioni.",
    ],
    accent: "from-violet-500/20 via-white/8 to-transparent",
  },
  "Multi-tecnologia": {
    eyebrow: "Unified Stack",
    bullets: [
      "Frontend, backend, database, tooling e deploy dentro lo stesso ecosistema.",
      "Capisci non solo le singole tecnologie, ma anche come si incastrano tra loro.",
      "La visione giusta per passare da studente a full stack developer.",
    ],
    accent: "from-cyan-400/20 via-fuchsia-500/14 to-transparent",
  },
  "Community": {
    eyebrow: "Shared Momentum",
    bullets: [
      "Un contesto che ti fa sentire parte di un percorso, non solo davanti a una lezione.",
      "Motivazione, confronto e senso di avanzamento collettivo.",
      "Perché crescere come developer e anche una questione di ambiente.",
    ],
    accent: "from-sky-400/20 via-primary/12 to-transparent",
  },
};

function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/2 h-[700px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-br from-cyan-400/18 via-primary/14 to-transparent blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -22, 0], y: [0, 24, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-0 h-[440px] w-[440px] rounded-full bg-gradient-to-tl from-fuchsia-500/12 to-transparent blur-3xl"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.05)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-cyan-400/25 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-fuchsia-400/20 to-transparent" />
      </div>

      {HERO_FLOATING_TAGS.map((tag, index) => (
        <motion.div
          key={tag.label}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: [0.45, 0.9, 0.45], y: [0, -10, 0] }}
          transition={{ duration: 6 + index, delay: index * 0.35, repeat: Infinity, ease: "easeInOut" }}
          className={`pointer-events-none absolute hidden rounded-full border border-white/15 bg-slate-950/55 px-4 py-2 text-xs font-mono text-cyan-200 shadow-[0_10px_35px_rgba(15,23,42,0.35)] backdrop-blur-md lg:block ${tag.className}`}
        >
          {tag.label}
        </motion.div>
      ))}

      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          {/* Headline */}
          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-5xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Diventa{" "}
            <span className="relative inline-block">
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-300 via-primary to-fuchsia-400 bg-clip-text text-transparent blur-xl opacity-75">
                Full Stack Developer
              </span>
              <span className="relative bg-gradient-to-r from-primary via-purple-500 to-blue-500 bg-clip-text text-transparent">
                Full Stack Developer
              </span>
            </span>{" "}
            con un ambiente che sembra gia codice in produzione
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            Impara HTML, CSS, JavaScript, React, Node.js e tutte le tecnologie più richieste.
            Corsi strutturati, esercizi pratici, progetti reali e un workflow che parla la lingua di terminale, API e deploy.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-8"
          >
            <Badge
              variant="secondary"
              className="gap-2 border border-slate-900/10 bg-white/45 px-4 py-1.5 text-sm text-slate-950 shadow-[0_8px_30px_rgba(15,23,42,0.18)] backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-white"
            >
              <Sparkles className="h-3.5 w-3.5 text-primary dark:text-primary" />
              Piattaforma di studio per developer
            </Badge>
          </motion.div>

          {/* CTAs */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link href="/register">
              <Button variant="gradient" size="xl" className="gap-2 group">
                Inizia Gratuitamente
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/courses">
              <Button variant="outline" size="xl" className="gap-2">
                <Play className="h-4 w-4" />
                Esplora i Corsi
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-14 flex flex-wrap justify-center gap-8 sm:gap-16 lg:justify-start"
          >
            {[
              { value: `${MOCK_STATS.totalCourses}+`, label: "Corsi" },
              { value: `${MOCK_STATS.totalLessons}+`, label: "Lezioni" },
              { value: `${MOCK_STATS.totalProjects}+`, label: "Progetti" },
              { value: `${(MOCK_STATS.totalStudents / 1000).toFixed(1)}k`, label: "Studenti" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="relative overflow-hidden rounded-[28px] border border-white/15 bg-slate-950/70 p-4 shadow-[0_30px_120px_rgba(15,23,42,0.55)] backdrop-blur-xl"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.2),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.16),transparent_34%)]" />
              <div className="relative rounded-3xl border border-white/10 bg-slate-950/80">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-cyan-200/80">
                    stackforge.dev
                  </div>
                </div>

                <div className="grid gap-4 p-5">
                  <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/8 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
                        Terminal
                      </span>
                      <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-[10px] font-medium text-emerald-300">
                        live
                      </span>
                    </div>
                    <div className="space-y-2 font-mono text-sm">
                      {HERO_TERMINAL_LINES.map((line, index) => (
                        <motion.div
                          key={line.text}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.45 + index * 0.12 }}
                          className="flex items-start gap-3"
                        >
                          <span className="text-fuchsia-300">{line.prompt}</span>
                          <span className={line.tone}>{line.text}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <motion.div
                      className="rounded-2xl border border-white/10 bg-white/5 p-4"
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Workflow</p>
                      <div className="mt-3 space-y-3">
                        {["Learn", "Build", "Ship"].map((step, index) => (
                          <div key={step} className="flex items-center gap-3">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-xs font-semibold text-cyan-200">
                              {index + 1}
                            </div>
                            <span className="text-sm font-medium text-slate-100">{step}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>

                    <motion.div
                      className="rounded-2xl border border-white/10 bg-white/5 p-4"
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Progress Sync</p>
                      <div className="mt-4 space-y-4">
                        <div>
                          <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
                            <span>Frontend Track</span>
                            <span>74%</span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-white/8">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: "74%" }}
                              transition={{ duration: 1, delay: 0.8 }}
                              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-primary to-fuchsia-500"
                            />
                          </div>
                        </div>
                        <div className="rounded-xl border border-fuchsia-400/15 bg-fuchsia-400/8 px-3 py-2 text-xs text-fuchsia-100">
                          Deploy target ready. Next milestone: API auth + dashboard.
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { TECH_LOGO_MAP } from "@/lib/tech-logos";

function TechnologiesSection() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(15,23,42,0.02),rgba(15,23,42,0.07))]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/35 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          {...fadeUp}
          className="mb-16 rounded-[28px] border border-white/10 bg-slate-950/82 p-6 text-white shadow-[0_30px_100px_rgba(15,23,42,0.28)] backdrop-blur-xl sm:p-8"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Badge className="mb-4 border border-cyan-400/20 bg-cyan-400/10 text-cyan-200">
                Dev Stack
              </Badge>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Il tuo environment, tecnologia per tecnologia
              </h2>
              <p className="mt-4 max-w-2xl text-slate-300">
                Da HTML a React, da PHP a Node.js. La sezione non presenta solo loghi: sembra la dashboard di un ambiente di sviluppo che si accende modulo dopo modulo.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: "Frontend", value: "18 moduli", tone: "text-cyan-200" },
                { label: "Backend", value: "12 moduli", tone: "text-fuchsia-200" },
                { label: "Deploy", value: "CI ready", tone: "text-emerald-200" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">{item.label}</p>
                  <p className={`mt-2 text-sm font-semibold ${item.tone}`}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {TECHNOLOGIES.slice(0, 18).map((tech, i) => (
            <motion.div
              key={tech.slug}
              {...stagger}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Link href={`/technologies/${tech.slug}`}>
                <Card className="group cursor-pointer overflow-hidden border-white/10 bg-white/60 shadow-[0_16px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-[0_20px_60px_rgba(34,211,238,0.14)] dark:bg-slate-950/60">
                  <CardContent className="relative flex flex-col items-center gap-3 p-5 text-center">
                    <div className="absolute inset-x-4 top-3 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-900/8 bg-white/65 transition-transform group-hover:scale-110 dark:border-white/10 dark:bg-white/5">
                      {TECH_LOGO_MAP[tech.slug] ? (
                        <img
                          src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${TECH_LOGO_MAP[tech.slug]}.svg`}
                          alt={tech.name}
                          width={48}
                          height={48}
                          className="h-10 w-10 object-contain"
                        />
                      ) : (
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold text-white"
                          style={{ background: tech.color }}
                        >
                          {tech.name[0]}
                        </div>
                      )}
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold">{tech.name}</p>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                        {TECH_TYPES[tech.type].label}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div {...fadeUp} className="text-center mt-10">
          <Link href="/technologies">
            <Button variant="outline" className="gap-2">
              Vedi tutte le tecnologie
              <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function CoursesPreview() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Corsi</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Percorsi di studio strutturati
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Ogni corso è progettato per portarti da zero a competente, con teoria, pratica e progetti reali.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_COURSES.filter((c) => c.featured).slice(0, 8).map((course, i) => (
            <motion.div
              key={course.id}
              {...stagger}
              transition={{ duration: 0.3, delay: i * 0.1 }}
            >
              <Link href={`/courses/${course.slug}`}>
                <Card className="group h-full cursor-pointer hover:shadow-xl hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  {/* Cover gradient */}
                  <div className="h-32 bg-gradient-to-br from-primary/20 via-purple-500/10 to-blue-500/10 flex items-center justify-center relative">
                    <Code2 className="h-10 w-10 text-primary/40" />
                    <Badge
                      variant={course.level === "BEGINNER" ? "success" : course.level === "INTERMEDIATE" ? "warning" : "destructive"}
                      className="absolute top-3 right-3"
                    >
                      {LEVELS[course.level].label}
                    </Badge>
                  </div>
                  <CardContent className="p-5">
                    <p className="text-xs text-primary font-medium mb-1">{course.technology}</p>
                    <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                      {course.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{course.modules} moduli</span>
                      <span>{course.lessons} lezioni</span>
                    </div>
                    <div className="flex items-center gap-1 mt-3">
                      <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-medium">{course.rating}</span>
                      <span className="text-xs text-muted-foreground ml-1">({course.enrolled})</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div {...fadeUp} className="text-center mt-10">
          <Link href="/courses">
            <Button variant="gradient" className="gap-2">
              Esplora tutti i corsi
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const [activeFeature, setActiveFeature] = useState<(typeof FEATURES)[number] | null>(null);

  return (
    <section className="py-24 bg-card/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Vantaggi</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Tutto ciò che ti serve per crescere
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Una piattaforma completa progettata per accelerare il tuo percorso di apprendimento.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                {...stagger}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <motion.button
                  type="button"
                  layoutId={`feature-card-${feature.title}`}
                  onClick={() => setActiveFeature(feature)}
                  className="block h-full w-full text-left"
                >
                  <Card className="group h-full cursor-pointer overflow-hidden border-white/10 bg-white/60 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/25 hover:shadow-[0_22px_60px_rgba(34,211,238,0.12)] dark:bg-slate-950/50">
                    <CardContent className="relative p-6">
                      <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_35%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      <div className="relative">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                        <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-cyan-500/80 dark:text-cyan-200/70">
                          Apri dettaglio
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        <AnimatePresence>
          {activeFeature && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-md"
              onClick={() => setActiveFeature(null)}
            >
              <motion.div
                layoutId={`feature-card-${activeFeature.title}`}
                initial={{ scale: 0.92, rotate: -6, y: 36 }}
                animate={{ scale: 1, rotate: 0, y: 0 }}
                exit={{ scale: 0.9, rotate: 8, y: -24, opacity: 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
                className="w-full max-w-2xl"
                onClick={(event) => event.stopPropagation()}
              >
                <Card className="overflow-hidden border-white/10 bg-slate-950/88 text-white shadow-[0_35px_140px_rgba(15,23,42,0.6)] backdrop-blur-2xl">
                  <CardContent className="relative p-0">
                    <div className={`absolute inset-0 bg-gradient-to-br ${FEATURE_DETAILS[activeFeature.title]?.accent ?? "from-cyan-400/20 via-primary/12 to-transparent"}`} />
                    <div className="relative p-6 sm:p-8">
                      <div className="flex items-start justify-between gap-4">
                        <div className="max-w-lg">
                          <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-200/75">
                            {FEATURE_DETAILS[activeFeature.title]?.eyebrow ?? "Feature Detail"}
                          </p>
                          <div className="mt-4 flex items-center gap-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/12 bg-white/10">
                              <activeFeature.icon className="h-7 w-7 text-cyan-200" />
                            </div>
                            <div>
                              <h3 className="text-2xl font-semibold sm:text-3xl">{activeFeature.title}</h3>
                              <p className="mt-2 text-sm text-slate-300 sm:text-base">{activeFeature.description}</p>
                            </div>
                          </div>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="rounded-xl text-slate-300 hover:bg-white/10 hover:text-white"
                          onClick={() => setActiveFeature(null)}
                        >
                          <X className="h-5 w-5" />
                        </Button>
                      </div>

                      <div className="mt-8 grid gap-4">
                        {(FEATURE_DETAILS[activeFeature.title]?.bullets ?? []).map((bullet) => (
                          <motion.div
                            key={bullet}
                            initial={{ opacity: 0, x: -20, rotate: -2 }}
                            animate={{ opacity: 1, x: 0, rotate: 0 }}
                            transition={{ type: "spring", stiffness: 200, damping: 20 }}
                            className="rounded-2xl border border-white/10 bg-white/6 p-4"
                          >
                            <div className="flex items-start gap-3">
                              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10 text-cyan-200">
                                <CheckCircle2 className="h-4 w-4" />
                              </div>
                              <p className="text-sm leading-relaxed text-slate-200">{bullet}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-slate-400">
                          Esperienza espandibile progettata per rendere ogni vantaggio più tangibile e memorabile.
                        </p>
                        <Button variant="gradient" className="gap-2" onClick={() => setActiveFeature(null)}>
                          Chiudi dettaglio
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function RoadmapPreview() {
  const steps = [
    { title: "HTML & CSS", desc: "Struttura e stile del web", done: true },
    { title: "JavaScript", desc: "Logica e interattività", done: true },
    { title: "React", desc: "Componenti e UI moderne", done: false },
    { title: "Node.js", desc: "Backend e API", done: false },
    { title: "Database", desc: "Persistenza dati", done: false },
    { title: "Full Stack", desc: "Progetti completi", done: false },
  ];

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Roadmap</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Il tuo percorso verso il Full Stack
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Una roadmap chiara e interattiva che ti guida passo dopo passo.
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />

          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              {...stagger}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className="relative flex items-start gap-6 pb-10 last:pb-0"
            >
              <div
                className={`relative z-10 h-12 w-12 rounded-full flex items-center justify-center shrink-0 ${
                  step.done
                    ? "bg-success text-white"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {step.done ? (
                  <CheckCircle2 className="h-6 w-6" />
                ) : (
                  <span className="text-sm font-bold">{i + 1}</span>
                )}
              </div>
              <div className="pt-1">
                <h3 className="font-semibold text-lg">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div {...fadeUp} className="text-center mt-12">
          <Link href="/roadmap">
            <Button variant="outline" className="gap-2">
              Vedi la roadmap completa
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="py-24 bg-card/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Recensioni</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Cosa dicono i nostri studenti
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((item, i) => (
            <motion.div
              key={item.name}
              {...stagger}
              transition={{ duration: 0.3, delay: i * 0.1 }}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: item.rating }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                    &ldquo;{item.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="text-xs">{item.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">FAQ</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Domande frequenti
          </h2>
        </motion.div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, i) => (
            <motion.div
              key={i}
              {...stagger}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Card className="overflow-hidden">
                <details className="group">
                  <summary className="flex cursor-pointer items-center justify-between p-5 font-medium text-sm hover:bg-accent/50 transition-colors list-none">
                    {item.question}
                    <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-90" />
                  </summary>
                  <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                    {item.answer}
                  </div>
                </details>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-card/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          {...fadeUp}
          className="relative rounded-3xl bg-gradient-to-br from-primary via-purple-500 to-blue-600 p-12 sm:p-16 text-center overflow-hidden"
        >
          {/* Decorations */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl" />

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Pronto a iniziare il tuo percorso?
            </h2>
            <p className="text-lg text-white/80 max-w-xl mx-auto mb-8">
              Unisciti a migliaia di sviluppatori che hanno scelto StackForge per costruire il loro futuro nel web development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="xl" className="bg-white text-primary hover:bg-white/90 gap-2 group">
                  Crea il tuo account gratuito
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/courses">
                <Button size="xl" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                  Sfoglia i corsi
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export {
  HeroSection,
  TechnologiesSection,
  CoursesPreview,
  FeaturesSection,
  RoadmapPreview,
  TestimonialsSection,
  FAQSection,
  CTASection,
};
