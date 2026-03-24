"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft, Clock, Zap, Star, Users, CheckCircle2,
  Play, RotateCcw, Lightbulb, Send, Code2, Flame,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import Link from "next/link";
import { EXERCISES } from "@/lib/exercises-data";
import { getExerciseDetails } from "@/lib/exercise-details-data";
import { toast } from "@/hooks/use-toast";
import { useSession } from "next-auth/react";

const difficultyConfig: Record<string, { color: string; icon: typeof Zap }> = {
  Principiante: { color: "text-green-500", icon: Zap },
  Intermedio: { color: "text-yellow-500", icon: Star },
  Avanzato: { color: "text-red-500", icon: Flame },
};

const STORAGE_KEY = "sf_exercise_progress";

function getStoredExercises(): Record<string, { completed: boolean; code: string }> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

export default function ExerciseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session, status } = useSession();
  const [code, setCode] = useState("");
  const [showHints, setShowHints] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [runFeedback, setRunFeedback] = useState<{ passed: boolean; label: string }[]>([]);

  const exerciseBase = EXERCISES.find((e) => e.id === (params.id as string));
  const details = exerciseBase ? getExerciseDetails(exerciseBase) : null;

  if (!exerciseBase || !details) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Esercizio non trovato</h2>
          <p className="text-muted-foreground mb-4">L&apos;esercizio richiesto non esiste.</p>
          <Button onClick={() => router.push("/exercises")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Torna agli esercizi
          </Button>
        </div>
      </div>
    );
  }

  const exercise = { ...exerciseBase, ...details };

  useEffect(() => {
    const stored = getStoredExercises()[exercise.id];
    setCode(stored?.code || exercise.starterCode);
    setIsCompleted(Boolean(stored?.completed));
    setSubmitted(Boolean(stored?.completed));
  }, [exercise.id, exercise.starterCode]);

  useEffect(() => {
    if (status !== "authenticated") return;

    const loadRemoteSubmission = async () => {
      try {
        const response = await fetch(`/api/exercises/submit?id=${exercise.id}`);
        if (!response.ok) return;
        const data = await response.json();
        if (!data.submission) return;
        setCode(data.submission.code || exercise.starterCode);
        setIsCompleted(Boolean(data.submission.passed));
        setSubmitted(Boolean(data.submission.passed));
      } catch {
        // keep local fallback
      }
    };

    void loadRemoteSubmission();
  }, [exercise.id, exercise.starterCode, status]);

  const toggleHint = (index: number) => {
    setShowHints((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const saveProgress = (nextCode: string, completed: boolean) => {
    const stored = getStoredExercises();
    stored[exercise.id] = { code: nextCode, completed };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  };

  const runChecks = () => {
    const nextFeedback = exercise.validationChecks.map((check) => ({
      label: `Presenza di '${check}'`,
      passed: code.toLowerCase().includes(check.toLowerCase()),
    }));
    setRunFeedback(nextFeedback);
    setSubmitted(false);

    const passedCount = nextFeedback.filter((item) => item.passed).length;
    toast({
      title: passedCount === nextFeedback.length ? "Controlli superati" : "Controlli parziali",
      description: `${passedCount}/${nextFeedback.length} controlli locali risultano soddisfatti.`,
    });
  };

  const submitSolution = () => {
    const currentFeedback = runFeedback.length
      ? runFeedback
      : exercise.validationChecks.map((check) => ({
          label: `Presenza di '${check}'`,
          passed: code.toLowerCase().includes(check.toLowerCase()),
        }));

    setRunFeedback(currentFeedback);

    if (!currentFeedback.every((item) => item.passed)) {
      toast({
        title: "Soluzione incompleta",
        description: "Esegui e completa tutti i controlli locali prima di inviare la soluzione.",
        variant: "destructive",
      });
      return;
    }

    setSubmitted(true);
    setIsCompleted(true);
    saveProgress(code, true);
    if (session?.user?.id) {
      void fetch("/api/exercises/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exerciseId: exercise.id,
          code,
          passed: true,
          score: exercise.points,
        }),
      });
    }
    toast({
      title: "Esercizio completato",
      description: `Hai guadagnato ${exercise.points} XP su ${exercise.title}.`,
    });
  };

  const diffConfig = difficultyConfig[exercise.difficulty];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Link
          href="/exercises"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Torna agli esercizi
        </Link>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary">{exercise.technology}</Badge>
              <Badge variant="outline" className={diffConfig.color}>
                {exercise.difficulty}
              </Badge>
              {isCompleted && <Badge variant="success">Completato</Badge>}
            </div>
            <h1 className="text-2xl md:text-3xl font-bold">{exercise.title}</h1>
            <p className="text-muted-foreground mt-1">{exercise.description}</p>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground shrink-0">
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{exercise.estimatedTime}</span>
            <span className="flex items-center gap-1"><Zap className="h-4 w-4 text-primary" />{exercise.points} pts</span>
            <span className="flex items-center gap-1"><Users className="h-4 w-4" />{exercise.completedBy}</span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Instructions */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <Card className="h-full">
            <Tabs defaultValue="instructions">
              <CardHeader className="pb-0">
                <TabsList>
                  <TabsTrigger value="instructions">Istruzioni</TabsTrigger>
                  <TabsTrigger value="hints">Suggerimenti</TabsTrigger>
                  <TabsTrigger value="tests">Test Cases</TabsTrigger>
                </TabsList>
              </CardHeader>
              <CardContent className="pt-4">
                <TabsContent value="instructions" className="mt-0">
                  <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-line">
                    {exercise.instructions}
                  </div>
                </TabsContent>
                <TabsContent value="hints" className="mt-0 space-y-3">
                  {exercise.hints.map((hint, i) => (
                    <div key={i}>
                      <button
                        onClick={() => toggleHint(i)}
                        className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors w-full text-left"
                      >
                        <Lightbulb className="h-4 w-4 text-yellow-500" />
                        Suggerimento {i + 1}
                      </button>
                      {showHints.includes(i) && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="text-sm text-muted-foreground mt-1 pl-6"
                        >
                          {hint}
                        </motion.p>
                      )}
                    </div>
                  ))}
                </TabsContent>
                <TabsContent value="tests" className="mt-0 space-y-2">
                  {exercise.testCases.map((tc, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      {submitted || runFeedback[i]?.passed ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border-2 shrink-0" />
                      )}
                      <div className="text-sm font-mono">
                        <span className="text-muted-foreground">{tc.input}</span>
                        <span className="mx-2">→</span>
                        <span className="text-primary">{tc.expected}</span>
                      </div>
                    </div>
                  ))}
                </TabsContent>
              </CardContent>
            </Tabs>
          </Card>
        </motion.div>

        {/* Right: Code Editor */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
          <Card className="h-full flex flex-col">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Code2 className="h-4 w-4" />
                  Editor
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => { setCode(exercise.starterCode); setSubmitted(false); }}
                  >
                    <RotateCcw className="h-3.5 w-3.5 mr-1" />
                    Reset
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col gap-4">
              <textarea
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  saveProgress(e.target.value, isCompleted);
                }}
                className="flex-1 min-h-75 w-full rounded-xl border bg-muted/50 p-4 font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                spellCheck={false}
              />
              {runFeedback.length > 0 && (
                <div className="space-y-2 rounded-xl border bg-muted/30 p-4">
                  <p className="text-sm font-medium">Controlli locali</p>
                  {runFeedback.map((item) => (
                    <div key={item.label} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className={item.passed ? "text-green-500 font-medium" : "text-yellow-500 font-medium"}>
                        {item.passed ? "OK" : "Da completare"}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={runChecks}
                >
                  <Play className="h-4 w-4 mr-1" />
                  Esegui
                </Button>
                <Button
                  className="flex-1"
                  onClick={submitSolution}
                >
                  <Send className="h-4 w-4 mr-1" />
                  Invia Soluzione
                </Button>
              </div>
              {status !== "authenticated" && (
                <p className="text-xs text-muted-foreground">
                  Stato salvato in locale. Accedi per sincronizzare invii e completamenti sul server.
                </p>
              )}
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-green-500/10 border border-green-500/20"
                >
                  <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                    <CheckCircle2 className="h-5 w-5" />
                    <span className="font-semibold">Tutti i test superati!</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Hai guadagnato <strong>{exercise.points} XP</strong>. Ottimo lavoro!
                  </p>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
