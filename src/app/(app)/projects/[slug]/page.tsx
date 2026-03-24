"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft, Clock, Star, CheckCircle2, Circle,
  Rocket, ExternalLink, BookOpen, ChevronRight, RotateCcw,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MOCK_PROJECTS, LEVELS } from "@/lib/constants";
import { getProjectDetails } from "@/lib/projects-details-data";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { toast } from "@/hooks/use-toast";

// ─── localStorage helpers ───
const STORAGE_KEY = "sf_project_progress";

function loadProgress(): Record<string, boolean[]> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveProgress(data: Record<string, boolean[]>) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session, status } = useSession();
  const slug = params.slug as string;

  const project = MOCK_PROJECTS.find((p) => p.slug === slug);
  const details = project ? getProjectDetails(slug, project.title) : null;
  const totalSteps = details?.steps.length ?? 0;

  const [completedSteps, setCompletedSteps] = useState<boolean[]>([]);

  // Carica progresso da localStorage
  useEffect(() => {
    if (!details) return;
    const all = loadProgress();
    const saved = all[slug];
    if (saved && saved.length === details.steps.length) {
      setCompletedSteps(saved);
    } else {
      setCompletedSteps(new Array(details.steps.length).fill(false));
    }
  }, [slug, details]);

  useEffect(() => {
    if (!details || status !== "authenticated") return;

    const loadRemoteProgress = async () => {
      try {
        const response = await fetch(`/api/projects/progress?slug=${slug}`);
        if (!response.ok) return;
        const data = await response.json();
        const remoteCount = Number(data.progress?.currentStep || 0);
        const next = new Array(details.steps.length).fill(false).map((_, index) => index < remoteCount);
        if (data.progress?.completed) {
          next.fill(true);
        }
        setCompletedSteps(next);
      } catch {
        // keep local fallback
      }
    };

    void loadRemoteProgress();
  }, [details, slug, status]);

  const syncRemoteProgress = useCallback(async (steps: boolean[]) => {
    if (!session?.user?.id) return;
    try {
      await fetch("/api/projects/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          currentStep: steps.filter(Boolean).length,
          completed: steps.every(Boolean),
        }),
      });
    } catch {
      // fallback remains local
    }
  }, [session?.user?.id, slug]);

  const toggleStep = useCallback(
    (index: number) => {
      setCompletedSteps((prev) => {
        const next = [...prev];
        next[index] = !next[index];
        // Salva in localStorage
        const all = loadProgress();
        all[slug] = next;
        saveProgress(all);
        void syncRemoteProgress(next);
        return next;
      });
    },
    [slug, syncRemoteProgress],
  );

  const resetProgress = useCallback(() => {
    if (!details) return;
    const fresh = new Array(details.steps.length).fill(false);
    setCompletedSteps(fresh);
    const all = loadProgress();
    all[slug] = fresh;
    saveProgress(all);
    void syncRemoteProgress(fresh);
  }, [slug, details]);

  if (!project || !details) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Progetto non trovato</h2>
          <p className="text-muted-foreground mb-4">Il progetto richiesto non esiste.</p>
          <Button onClick={() => router.push("/projects")}>
            <ArrowLeft className="h-4 w-4 mr-2" /> Torna ai progetti
          </Button>
        </div>
      </div>
    );
  }

  const levelInfo = LEVELS[project.difficulty as keyof typeof LEVELS];
  const doneCount = completedSteps.filter(Boolean).length;
  const progressPercent = totalSteps > 0 ? Math.round((doneCount / totalSteps) * 100) : 0;
  const isCompleted = doneCount === totalSteps && totalSteps > 0;
  // Primo step non completato in ordine
  const nextStepIndex = completedSteps.findIndex((done) => !done);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="h-4 w-4" /> Torna ai progetti
        </Link>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              {project.stack.map((tech) => (
                <Badge key={tech} variant="secondary">{tech}</Badge>
              ))}
              <Badge variant="outline" className={levelInfo?.color}>{levelInfo?.label}</Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold">{project.title}</h1>
            <p className="text-muted-foreground mt-1 max-w-2xl">{project.description}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {doneCount > 0 && (
              <Button variant="ghost" size="sm" onClick={resetProgress} title="Resetta progresso">
                <RotateCcw className="h-4 w-4 mr-1" /> Reset
              </Button>
            )}
            {isCompleted ? (
              <Badge className="bg-green-500 text-white gap-1 py-1.5 px-3">
                <Trophy className="h-4 w-4" /> Completato!
              </Badge>
            ) : nextStepIndex >= 0 ? (
              <Button
                size="sm"
                onClick={() => {
                  document.getElementById(`step-${nextStepIndex}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
                    if (!session?.user?.id) {
                      toast({ title: "Salvataggio locale", description: "Accedi per sincronizzare il progresso progetto sul server." });
                    }
                }}
              >
                <Rocket className="h-4 w-4 mr-1" />
                {doneCount > 0 ? "Continua" : "Inizia"}
              </Button>
            ) : null}
          </div>
        </div>
      </motion.div>

      {/* Progress bar */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="font-medium">Progresso</span>
              <span className="text-muted-foreground">{doneCount}/{totalSteps} step completati</span>
            </div>
            <Progress value={progressPercent} className="h-2" />
            <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {project.duration} min stimati</span>
              {isCompleted && <span className="text-green-500 font-medium">Progetto completato!</span>}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main: Steps */}
        <div className="lg:col-span-2 space-y-6">
          {/* Overview */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <BookOpen className="h-4 w-4" /> Panoramica
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">{details.overview}</p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Steps */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Step del progetto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                {details.steps.map((step, i) => {
                  const done = completedSteps[i] ?? false;
                  const isCurrent = i === nextStepIndex;
                  return (
                    <div
                      key={i}
                      id={`step-${i}`}
                      className={`flex items-start gap-3 p-3 rounded-xl transition-colors cursor-pointer group ${
                        done ? "bg-green-500/5" : isCurrent ? "bg-primary/5" : "hover:bg-muted/50"
                      }`}
                      onClick={() => toggleStep(i)}
                    >
                      <div className="mt-0.5">
                        {done ? (
                          <CheckCircle2 className="h-5 w-5 text-green-500" />
                        ) : isCurrent ? (
                          <div className="h-5 w-5 rounded-full border-2 border-primary flex items-center justify-center group-hover:border-green-500 transition-colors">
                            <div className="h-2 w-2 rounded-full bg-primary group-hover:bg-green-500 transition-colors" />
                          </div>
                        ) : (
                          <Circle className="h-5 w-5 text-muted-foreground/40 group-hover:text-primary/60 transition-colors" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${done ? "line-through text-muted-foreground" : ""}`}>
                          Step {i + 1}: {step.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
                      </div>
                      {isCurrent && !done && (
                        <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Learning goals */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Star className="h-4 w-4 text-yellow-500" /> Obiettivi
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {details.learningGoals.map((goal, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm">{goal}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Prerequisites */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Prerequisiti</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {details.prerequisites.map((pre, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {pre}
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Resources */}
          {details.resources.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Risorse utili</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {details.resources.map((res, i) => (
                    <a
                      key={i}
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-primary hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      {res.title}
                    </a>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
