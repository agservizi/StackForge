"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal, Search, Filter, Clock, Zap, Star, CheckCircle2,
  Play, ArrowRight, Code2, Trophy, Flame, Lock,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { EXERCISES, DAILY_CHALLENGES } from "@/lib/exercises-data";

// ─── Costanti ─────────────────────────────────────────────────────────────────

const STORAGE_KEY = "sf_exercise_progress";

const difficultyConfig = {
  Principiante: { color: "success" as const, icon: Zap },
  Intermedio:   { color: "warning" as const, icon: Star },
  Avanzato:     { color: "destructive" as const, icon: Flame },
};

const allTech        = ["Tutti", ...Array.from(new Set(EXERCISES.map((e) => e.technology)))];
const allDifficulties = ["Tutti", "Principiante", "Intermedio", "Avanzato"];

// ─── Helper: sfida del giorno deterministica per data ────────────────────────

function getDailyChallenge() {
  const seed = new Date().toDateString(); // stabile per tutto il giorno
  let hash = 0;
  for (const ch of seed) hash = (hash * 31 + ch.charCodeAt(0)) % DAILY_CHALLENGES.length;
  return DAILY_CHALLENGES[hash];
}

// ─── Helper: countdown fino a mezzanotte ────────────────────────────────────

function getTimeUntilMidnight(): string {
  const now      = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diff = midnight.getTime() - now.getTime();
  const h    = Math.floor(diff / 3_600_000);
  const m    = Math.floor((diff % 3_600_000) / 60_000);
  return `${h}h ${String(m).padStart(2, "0")}m`;
}

// ─── Helper: leggi completamenti da localStorage ─────────────────────────────

function loadCompletedIds(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") as Record<
      string,
      { completed: boolean; code?: string }
    >;
    return new Set(
      Object.entries(raw)
        .filter(([, v]) => v.completed)
        .map(([k]) => k)
    );
  } catch {
    return new Set();
  }
}

// ─── Componente ──────────────────────────────────────────────────────────────

export default function ExercisesPage() {
  const [search,             setSearch]             = useState("");
  const [selectedTech,       setSelectedTech]       = useState("Tutti");
  const [selectedDifficulty, setSelectedDifficulty] = useState("Tutti");
  const [completedIds,       setCompletedIds]       = useState<Set<string>>(new Set());
  const [timeLeft,           setTimeLeft]           = useState("--h --m");
  const [mounted,            setMounted]            = useState(false);

  // Carica completamenti da localStorage (lato client)
  useEffect(() => {
    const fromStorage = loadCompletedIds();
    // Merge con i flag isCompleted hardcoded nel data (seed iniziale)
    const fromStatic  = new Set(EXERCISES.filter((e) => e.isCompleted).map((e) => e.id));
    setCompletedIds(new Set([...fromStorage, ...fromStatic]));
    setMounted(true);
  }, []);

  // Ascolta variazioni localStorage (navigazione da detail page)
  useEffect(() => {
    const onStorage = () => {
      const fromStorage = loadCompletedIds();
      const fromStatic  = new Set(EXERCISES.filter((e) => e.isCompleted).map((e) => e.id));
      setCompletedIds(new Set([...fromStorage, ...fromStatic]));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Countdown aggiornato ogni minuto
  useEffect(() => {
    setTimeLeft(getTimeUntilMidnight());
    const id = setInterval(() => setTimeLeft(getTimeUntilMidnight()), 60_000);
    return () => clearInterval(id);
  }, []);

  const dailyChallenge = getDailyChallenge();

  // Esercizio corrispondente alla sfida del giorno (per il link)
  const dailyChallengeExercise = EXERCISES.find(
    (e) =>
      e.technology === dailyChallenge.technology &&
      e.difficulty === dailyChallenge.difficulty
  );

  // Statistiche reali
  const completedExercises = EXERCISES.filter((e) => completedIds.has(e.id));
  const completedCount     = completedExercises.length;
  const totalPoints        = completedExercises.reduce((s, e) => s + e.points, 0);

  // Calcolo streak dai completamenti (semplificato: giorni consecutivi con almeno 1 esercizio)
  // Per ora usiamo il numero di esercizi completati diviso una stima
  const streakDays = Math.min(completedCount, 30);

  // Filtro base
  const applyBaseFilters = (list: typeof EXERCISES) =>
    list.filter((e) => {
      const matchSearch =
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.description.toLowerCase().includes(search.toLowerCase());
      const matchTech  = selectedTech       === "Tutti" || e.technology === selectedTech;
      const matchDiff  = selectedDifficulty === "Tutti" || e.difficulty === selectedDifficulty;
      return matchSearch && matchTech && matchDiff;
    });

  const allFiltered       = applyBaseFilters(EXERCISES);
  const todoFiltered      = applyBaseFilters(EXERCISES.filter((e) => !completedIds.has(e.id)));
  const completedFiltered = applyBaseFilters(EXERCISES.filter((e) => completedIds.has(e.id)));

  // ─── Card singola esercizio ───────────────────────────────────────────────

  const ExerciseCard = ({ ex }: { ex: typeof EXERCISES[number] }) => {
    const done      = completedIds.has(ex.id);
    const DiffIcon  = difficultyConfig[ex.difficulty].icon;
    return (
      <Link href={`/exercises/${ex.id}`} className="block">
        <Card className={`hover:shadow-md hover:border-primary/20 transition-all cursor-pointer ${done ? "opacity-70" : ""}`}>
          <CardContent className="p-5 flex items-center gap-4">
            <div className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${
              done ? "bg-green-500/10 text-green-500" : "bg-primary/10 text-primary"
            }`}>
              {done ? <CheckCircle2 className="h-5 w-5" /> : <Terminal className="h-5 w-5" />}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h3 className="font-semibold text-sm truncate">{ex.title}</h3>
                <Badge variant={difficultyConfig[ex.difficulty].color} className="text-[10px] px-1.5 py-0">
                  {ex.difficulty}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-1">{ex.description}</p>
              <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Code2 className="h-3 w-3" /> {ex.technology}</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {ex.estimatedTime}</span>
                <span>{ex.completedBy.toLocaleString()} completamenti</span>
              </div>
            </div>

            <div className="text-right shrink-0 flex flex-col items-end gap-2">
              <span className="text-sm font-bold text-primary">{ex.points} XP</span>
              {done ? (
                <Badge variant="success" className="text-xs">Completato</Badge>
              ) : (
                <Button size="sm" variant="outline" className="text-xs h-7 gap-1" asChild>
                  <span>Inizia <ArrowRight className="h-3 w-3" /></span>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </Link>
    );
  };

  const EmptyState = ({ label }: { label: string }) => (
    <div className="text-center py-12">
      <Terminal className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
      <p className="text-muted-foreground">{label}</p>
    </div>
  );

  // ─── Render ───────────────────────────────────────────────────────────────

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold mb-1">Esercizi</h1>
        <p className="text-muted-foreground">Metti alla prova le tue competenze con esercizi pratici e sfide quotidiane</p>
      </motion.div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          {
            label: "Completati",
            value: mounted ? `${completedCount}/${EXERCISES.length}` : "–",
            icon: CheckCircle2,
            color: "text-green-500",
          },
          {
            label: "Punti guadagnati",
            value: mounted ? `${totalPoints} XP` : "–",
            icon: Zap,
            color: "text-yellow-500",
          },
          {
            label: "Streak",
            value: mounted ? `${streakDays} gg` : "–",
            icon: Flame,
            color: "text-orange-500",
          },
          {
            label: "Progresso",
            value: mounted ? `${Math.round((completedCount / EXERCISES.length) * 100)}%` : "–",
            icon: Trophy,
            color: "text-purple-500",
          },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4 flex items-center gap-3">
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
              <div>
                <p className="text-sm font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Sfida del giorno */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card className="border-primary/30 bg-gradient-to-r from-primary/5 via-transparent to-primary/5">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge className="bg-gradient-to-r from-primary to-purple-500 text-white border-0">
                    <Flame className="h-3 w-3 mr-1" /> Sfida del Giorno
                  </Badge>
                  <Badge variant="warning">{dailyChallenge.difficulty}</Badge>
                </div>
                <h2 className="text-xl font-bold">{dailyChallenge.title}</h2>
                <p className="text-sm text-muted-foreground max-w-lg">{dailyChallenge.description}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Code2 className="h-3 w-3" /> {dailyChallenge.technology}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> Scade tra {timeLeft}
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center gap-2 shrink-0">
                <span className="text-3xl font-black text-primary">{dailyChallenge.points} XP</span>
                {dailyChallengeExercise ? (
                  <Button variant="gradient" className="gap-2" asChild>
                    <Link href={`/exercises/${dailyChallengeExercise.id}`}>
                      <Play className="h-4 w-4" /> Accetta la sfida
                    </Link>
                  </Button>
                ) : (
                  <Button variant="gradient" className="gap-2" asChild>
                    <Link href="/exercises">
                      <Play className="h-4 w-4" /> Accetta la sfida
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Filtri */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cerca esercizi..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-muted-foreground flex items-center gap-1 mr-1">
            <Filter className="h-3 w-3" /> Tecnologia:
          </span>
          {allTech.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTech(t)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                selectedTech === t
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border hover:border-primary/50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-muted-foreground flex items-center gap-1 mr-1">
            <Filter className="h-3 w-3" /> Livello:
          </span>
          {allDifficulties.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDifficulty(d)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                selectedDifficulty === d
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border hover:border-primary/50"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Tab Tutti / Da fare / Completati */}
      <Tabs defaultValue="all">
        <div className="flex items-center justify-between mb-4">
          <TabsList>
            <TabsTrigger value="all">
              Tutti
              <Badge variant="secondary" className="ml-2 text-[10px] px-1.5 py-0">
                {allFiltered.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="todo">
              Da fare
              <Badge variant="secondary" className="ml-2 text-[10px] px-1.5 py-0">
                {todoFiltered.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completati
              <Badge variant="success" className="ml-2 text-[10px] px-1.5 py-0">
                {completedFiltered.length}
              </Badge>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* ─── Tutti ─── */}
        <TabsContent value="all">
          <AnimatePresence mode="popLayout">
            <div className="flex flex-col gap-3">
              {allFiltered.length === 0 ? (
                <EmptyState label="Nessun esercizio trovato con i filtri selezionati." />
              ) : (
                allFiltered.map((ex, i) => (
                  <motion.div
                    key={ex.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: i * 0.02 }}
                  >
                    <ExerciseCard ex={ex} />
                  </motion.div>
                ))
              )}
            </div>
          </AnimatePresence>
        </TabsContent>

        {/* ─── Da fare ─── */}
        <TabsContent value="todo">
          <AnimatePresence mode="popLayout">
            <div className="flex flex-col gap-3">
              {todoFiltered.length === 0 ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="h-12 w-12 text-green-500/30 mx-auto mb-3" />
                  <p className="text-muted-foreground">
                    {completedIds.size > 0
                      ? "Hai completato tutti gli esercizi filtrati. Ottimo lavoro!"
                      : "Nessun esercizio trovato con i filtri selezionati."}
                  </p>
                </div>
              ) : (
                todoFiltered.map((ex, i) => (
                  <motion.div
                    key={ex.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: i * 0.02 }}
                  >
                    <ExerciseCard ex={ex} />
                  </motion.div>
                ))
              )}
            </div>
          </AnimatePresence>
        </TabsContent>

        {/* ─── Completati ─── */}
        <TabsContent value="completed">
          <AnimatePresence mode="popLayout">
            <div className="flex flex-col gap-3">
              {completedFiltered.length === 0 ? (
                <div className="text-center py-12">
                  <Terminal className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
                  <p className="text-muted-foreground">
                    Non hai ancora completato esercizi con i filtri selezionati.
                  </p>
                  <Button variant="outline" className="mt-4" onClick={() => {
                    setSelectedTech("Tutti");
                    setSelectedDifficulty("Tutti");
                    setSearch("");
                  }}>
                    Rimuovi filtri
                  </Button>
                </div>
              ) : (
                completedFiltered.map((ex, i) => (
                  <motion.div
                    key={ex.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: i * 0.02 }}
                  >
                    <ExerciseCard ex={ex} />
                  </motion.div>
                ))
              )}
            </div>
          </AnimatePresence>
        </TabsContent>
      </Tabs>
    </div>
  );
}
