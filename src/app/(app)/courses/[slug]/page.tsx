"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft, BookOpen, Clock, Star, Users, CheckCircle2,
  Play, Lock, ChevronRight, Award, Target, Code2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { MOCK_COURSES, LEVELS } from "@/lib/constants";
import { useSession } from "next-auth/react";
import { toast } from "@/hooks/use-toast";

const mockModules = [
  {
    id: "1", title: "Introduzione", lessons: [
      { id: "l1", title: "Cos'è e perché impararlo", duration: 10, completed: true },
      { id: "l2", title: "Setup dell'ambiente", duration: 15, completed: true },
      { id: "l3", title: "Il tuo primo progetto", duration: 20, completed: true },
    ],
  },
  {
    id: "2", title: "Concetti Fondamentali", lessons: [
      { id: "l4", title: "Sintassi base", duration: 25, completed: true },
      { id: "l5", title: "Strutture dati", duration: 30, completed: false },
      { id: "l6", title: "Funzioni e scope", duration: 35, completed: false },
      { id: "l7", title: "Operatori e espressioni", duration: 20, completed: false },
    ],
  },
  {
    id: "3", title: "Tecniche Intermedie", lessons: [
      { id: "l8", title: "Pattern comuni", duration: 30, completed: false },
      { id: "l9", title: "Error handling", duration: 25, completed: false },
      { id: "l10", title: "Best practices", duration: 20, completed: false },
    ],
  },
  {
    id: "4", title: "Progetto Pratico", lessons: [
      { id: "l11", title: "Pianificazione del progetto", duration: 15, completed: false },
      { id: "l12", title: "Implementazione", duration: 45, completed: false },
      { id: "l13", title: "Testing e deploy", duration: 30, completed: false },
    ],
  },
];

export default function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { status } = useSession();
  const course = MOCK_COURSES.find((c) => c.slug === slug) || MOCK_COURSES[0];
  const [enrolling, setEnrolling] = useState(false);
  const [enrolled, setEnrolled] = useState(course.progress > 0);
  const [serverProgress, setServerProgress] = useState<number | null>(null);

  const totalLessons = mockModules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedLessons = mockModules.reduce(
    (acc, m) => acc + m.lessons.filter((l) => l.completed).length, 0
  );
  const displayedProgress = serverProgress ?? course.progress ?? 0;

  useEffect(() => {
    if (status !== "authenticated") return;

    const loadEnrollment = async () => {
      try {
        const res = await fetch("/api/progress");
        if (!res.ok) return;
        const data = await res.json();
        const matchedEnrollment = data.enrollments?.find(
          (enrollment: { course?: { slug?: string }; progress?: number }) => enrollment.course?.slug === course.slug,
        );

        if (matchedEnrollment) {
          setEnrolled(true);
          setServerProgress(Math.round(Number(matchedEnrollment.progress) || 0));
        }
      } catch {
        // fallback to static catalog state
      }
    };

    void loadEnrollment();
  }, [course.slug, status]);

  const saveLocalEnrollment = (progress: number) => {
    try {
      const stored = JSON.parse(localStorage.getItem("sf_course_progress") || "{}");
      if (stored[course.slug] === undefined) stored[course.slug] = progress;
      localStorage.setItem("sf_course_progress", JSON.stringify(stored));
    } catch {}
  };

  const handleEnroll = async () => {
    setEnrolling(true);
    try {
      const res = await fetch("/api/enrollment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseSlug: course.slug }),
      });
      if (res.ok) {
        setEnrolled(true);
        setServerProgress(Math.max(displayedProgress, 0));
        saveLocalEnrollment(Math.max(displayedProgress, 0));
        toast({ title: "Iscrizione completata", description: `Sei iscritto a ${course.title}.` });
      } else {
        // API not available — enroll locally
        setEnrolled(true);
        setServerProgress(0);
        saveLocalEnrollment(0);
        toast({ title: "Iscrizione completata", description: `Sei iscritto a ${course.title}.` });
      }
    } catch {
      // Network error — enroll locally anyway
      setEnrolled(true);
      setServerProgress(0);
      saveLocalEnrollment(0);
      toast({ title: "Iscrizione completata", description: `Sei iscritto a ${course.title}.` });
    } finally {
      setEnrolling(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Back */}
      <Link href="/courses" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
        <ArrowLeft className="h-4 w-4" /> Torna ai corsi
      </Link>

      {/* Course header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid lg:grid-cols-3 gap-8"
      >
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="secondary">{course.technology}</Badge>
            <Badge variant={course.level === "BEGINNER" ? "success" : course.level === "INTERMEDIATE" ? "warning" : "destructive"}>
              {LEVELS[course.level].label}
            </Badge>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold">{course.title}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">{course.description}</p>

          <div className="flex items-center gap-6 text-sm text-muted-foreground flex-wrap">
            <span className="flex items-center gap-1">
              <BookOpen className="h-4 w-4" /> {course.modules} moduli
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" /> {Math.round(course.duration / 60)}h
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-4 w-4" /> {course.enrolled} iscritti
            </span>
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" /> {course.rating}
            </span>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              variant="gradient"
              size="lg"
              className="gap-2"
              onClick={!enrolled ? handleEnroll : undefined}
              disabled={enrolling}
            >
              <Play className="h-4 w-4" />
              {enrolling ? "Iscrizione..." : enrolled ? "Continua" : "Inizia Corso"}
            </Button>
            <Button variant="outline" size="lg">
              Aggiungi ai preferiti
            </Button>
          </div>
        </div>

        {/* Progress card */}
        <Card className="h-fit">
          <CardContent className="p-6 space-y-5">
            <div className="text-center">
              <div className="relative inline-flex items-center justify-center">
                <svg className="h-28 w-28 -rotate-90">
                  <circle cx="56" cy="56" r="48" fill="none" stroke="currentColor" strokeWidth="8" className="text-muted" />
                  <circle
                    cx="56" cy="56" r="48" fill="none" stroke="currentColor" strokeWidth="8"
                    className="text-primary"
                    strokeDasharray={`${2 * Math.PI * 48}`}
                    strokeDashoffset={`${2 * Math.PI * 48 * (1 - displayedProgress / 100)}`}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute text-2xl font-bold">{displayedProgress}%</span>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Lezioni completate</span>
                <span className="font-medium">{completedLessons}/{totalLessons}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tempo stimato</span>
                <span className="font-medium">{Math.round(course.duration / 60)}h</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Livello</span>
                <span className="font-medium">{LEVELS[course.level].label}</span>
              </div>
            </div>

            <Separator />

            <div>
              <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" /> Obiettivi
              </h4>
              <ul className="space-y-1.5">
                {["Padroneggiare i concetti base", "Scrivere codice pulito", "Creare progetti reali", "Superare il quiz finale"].map((obj) => (
                  <li key={obj} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                    {obj}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Modules & Lessons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Tabs defaultValue="curriculum">
          <TabsList className="mb-6">
            <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
            <TabsTrigger value="overview">Panoramica</TabsTrigger>
            <TabsTrigger value="reviews">Recensioni</TabsTrigger>
          </TabsList>

          <TabsContent value="curriculum" className="space-y-4">
            {mockModules.map((mod, mi) => (
              <Card key={mod.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                      <span className="h-7 w-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">
                        {mi + 1}
                      </span>
                      {mod.title}
                    </CardTitle>
                    <span className="text-xs text-muted-foreground">
                      {mod.lessons.filter((l) => l.completed).length}/{mod.lessons.length} completate
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 space-y-1">
                  {mod.lessons.map((lesson, li) => (
                    <Link
                      key={lesson.id}
                      href={`/courses/${slug}/lessons/${lesson.id}`}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors group"
                    >
                      {lesson.completed ? (
                        <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
                      ) : (
                        <div className="h-5 w-5 rounded-full border-2 border-muted-foreground/30 shrink-0 group-hover:border-primary transition-colors" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium group-hover:text-primary transition-colors">
                          {lesson.title}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground">{lesson.duration} min</span>
                      <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="overview">
            <Card>
              <CardContent className="p-6 prose prose-sm dark:prose-invert max-w-none">
                <h3>Descrizione del corso</h3>
                <p>{course.description}</p>
                <h3>Cosa imparerai</h3>
                <ul>
                  <li>Comprendere i concetti fondamentali</li>
                  <li>Scrivere codice pulito e manutenibile</li>
                  <li>Applicare best practices del settore</li>
                  <li>Costruire progetti reali da zero</li>
                  <li>Prepararti per il mondo del lavoro</li>
                </ul>
                <h3>Prerequisiti</h3>
                <ul>
                  <li>Conoscenza base del web</li>
                  <li>Un computer con connessione internet</li>
                  <li>Voglia di imparare!</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-center">
                    <p className="text-4xl font-bold">{course.rating}</p>
                    <div className="flex gap-0.5 mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{course.enrolled} recensioni</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Le recensioni saranno disponibili con il sistema completo.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
