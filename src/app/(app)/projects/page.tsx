"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderGit2, Search, Filter, Clock, ArrowRight,
  CheckCircle2, Layers, GitBranch,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { MOCK_PROJECTS } from "@/lib/constants";

const difficultyMap: Record<string, string> = {
  BEGINNER: "Principiante",
  INTERMEDIATE: "Intermedio",
  ADVANCED: "Avanzato",
};

const difficultyColors = {
  Principiante: "success" as const,
  Intermedio: "warning" as const,
  Avanzato: "destructive" as const,
};

const allDifficulties = ["Tutti", "Principiante", "Intermedio", "Avanzato"];

const STORAGE_KEY = "sf_project_progress";

function loadProjectProgress(): Record<string, boolean[]> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("Tutti");
  const [progressMap, setProgressMap] = useState<Record<string, boolean[]>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setProgressMap(loadProjectProgress());
    setMounted(true);

    // Sync when detail page updates progress
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setProgressMap(loadProjectProgress());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const projects = useMemo(() => MOCK_PROJECTS.map((p) => {
    const steps = Math.round(p.duration / 30);
    const saved = progressMap[p.slug];
    const completedSteps = saved ? saved.filter(Boolean).length : 0;
    return {
      id: p.id,
      slug: p.slug,
      title: p.title,
      description: p.description,
      technologies: p.stack,
      difficulty: (difficultyMap[p.difficulty] || "Intermedio") as "Principiante" | "Intermedio" | "Avanzato",
      estimatedHours: Math.round(p.duration / 60),
      steps,
      completedSteps,
    };
  }), [progressMap]);

  const filtered = useMemo(() => projects.filter((p) => {
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.technologies.some((t: string) => t.toLowerCase().includes(search.toLowerCase()));
    const matchDiff = selectedDifficulty === "Tutti" || p.difficulty === selectedDifficulty;
    return matchSearch && matchDiff;
  }), [projects, search, selectedDifficulty]);

  const inProgress = useMemo(() => projects.filter((p) => p.completedSteps > 0 && p.completedSteps < p.steps), [projects]);
  const completedProjects = useMemo(() => projects.filter((p) => p.steps > 0 && p.completedSteps >= p.steps), [projects]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold mb-1">Progetti</h1>
        <p className="text-muted-foreground">Costruisci progetti reali step-by-step e crea il tuo portfolio professionale</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Totale progetti", value: projects.length, icon: FolderGit2, color: "text-primary" },
          { label: "In corso", value: mounted ? inProgress.length : "–", icon: GitBranch, color: "text-yellow-500" },
          { label: "Completati", value: mounted ? completedProjects.length : "–", icon: CheckCircle2, color: "text-green-500" },
          { label: "Ore stimate", value: projects.reduce((s, p) => s + p.estimatedHours, 0), icon: Clock, color: "text-blue-500" },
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

      {/* Featured in-progress project */}
      {mounted && inProgress.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="border-primary/30 bg-linear-to-r from-primary/5 via-transparent to-primary/5">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <Badge className="bg-linear-to-r from-primary to-purple-500 text-white border-0">
                  <GitBranch className="h-3 w-3 mr-1" /> In corso
                </Badge>
              </div>
              <h2 className="text-xl font-bold mb-1">{inProgress[0].title}</h2>
              <p className="text-sm text-muted-foreground mb-4">{inProgress[0].description}</p>
              <div className="flex items-center gap-2 mb-3">
                <Progress value={(inProgress[0].completedSteps / inProgress[0].steps) * 100} className="flex-1 h-2" />
                <span className="text-xs font-medium text-muted-foreground">
                  {inProgress[0].completedSteps}/{inProgress[0].steps} step
                </span>
              </div>
              <Link href={`/projects/${inProgress[0].slug}`}>
                <Button variant="gradient" className="gap-2">
                  Continua il progetto <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cerca progetti o tecnologie..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-muted-foreground flex items-center gap-1 mr-1">
            <Filter className="h-3 w-3" /> Difficoltà:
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

      {/* Project grid */}
      <div className="grid md:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => {
            const progress = project.steps > 0 ? (project.completedSteps / project.steps) * 100 : 0;
            const isCompleted = project.steps > 0 && project.completedSteps >= project.steps;
            const isStarted = project.completedSteps > 0;
            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.03 }}
              >
                <Link href={`/projects/${project.slug}`}>
                  <Card className="h-full hover:shadow-md hover:border-primary/20 transition-all cursor-pointer group">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <FolderGit2 className="h-5 w-5 text-primary" />
                        </div>
                        <Badge variant={difficultyColors[project.difficulty]} className="text-xs shrink-0">
                          {project.difficulty}
                        </Badge>
                      </div>

                      <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} variant="outline" className="text-[10px] px-1.5 py-0">
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> ~{project.estimatedHours}h</span>
                        <span className="flex items-center gap-1"><Layers className="h-3 w-3" /> {project.steps} step</span>
                      </div>

                      {mounted && isStarted && (
                        <div className="mb-4">
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-muted-foreground">Progresso</span>
                            <span className="font-medium">{Math.round(progress)}%</span>
                          </div>
                          <Progress value={progress} className="h-1.5" />
                        </div>
                      )}

                      <Button
                        variant={isCompleted ? "outline" : isStarted ? "gradient" : "default"}
                        className="w-full gap-2"
                        size="sm"
                      >
                        {isCompleted ? (
                          <><CheckCircle2 className="h-4 w-4" /> Rivedi progetto</>
                        ) : isStarted ? (
                          <>Continua <ArrowRight className="h-4 w-4" /></>
                        ) : (
                          <>Inizia progetto <ArrowRight className="h-4 w-4" /></>
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <FolderGit2 className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground">Nessun progetto trovato con i filtri selezionati.</p>
        </div>
      )}
    </div>
  );
}
