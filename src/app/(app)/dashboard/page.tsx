"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  BookOpen, Clock, Flame, Trophy, ArrowRight,
  Play, CheckCircle2, BarChart3, Zap,
  Code2, Award, Brain,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MOCK_COURSES, LEVELS } from "@/lib/constants";
import { EXERCISES } from "@/lib/exercises-data";
import { QUIZZES } from "@/lib/quizzes-data";
import { countRoadmapStatuses, mergeRoadmapStatuses, type NodeStatus } from "@/lib/roadmap";
import { useSession } from "next-auth/react";

type ActiveCourse = Omit<(typeof MOCK_COURSES)[number], "progress"> & { progress: number };
type DashboardSnapshot = {
  activeCourses: ActiveCourse[];
  courseProgress: Record<string, number>;
  exData: Record<string, { completed?: boolean }>;
  rmData: Record<string, NodeStatus>;
  qData: Record<string, { attempts?: number; bestScore?: number }>;
  stats: {
    activeCourses: number;
    completedLessons: number;
    streak: number;
    xp: number;
  };
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

// ─── localStorage helpers ───

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    return JSON.parse(localStorage.getItem(key) || "null") ?? fallback;
  } catch {
    return fallback;
  }
}

function getLocalDashboardSnapshot(): DashboardSnapshot {
  const cp = readJson<Record<string, number>>("sf_course_progress", {});
  const ex = readJson<Record<string, { completed?: boolean }>>("sf_exercise_progress", {});
  const rm = readJson<Record<string, NodeStatus>>("sf_roadmap_status", {});
  const qr = readJson<Record<string, { attempts?: number; bestScore?: number }>>("sf_quiz_results", {});
  const lessonData = readJson<Record<string, boolean>>("sf_lesson_completed", {});
  const projectData = readJson<Record<string, { completed?: boolean } | boolean>>("sf_project_progress", {});

  const allActiveCourses = MOCK_COURSES
    .map((course) => ({ ...course, progress: cp[course.slug] ?? course.progress }))
    .filter((course) => course.progress > 0 && course.progress < 100);

  const roadmapCounts = countRoadmapStatuses(mergeRoadmapStatuses(rm));
  const completedLessonCount = Object.values(lessonData).filter(Boolean).length;
  const completedExCount = Object.values(ex).filter((value) => value?.completed).length;
  const completedProjectCount = Object.values(projectData).filter((value) =>
    typeof value === "boolean" ? value : Boolean(value?.completed)
  ).length;
  const quizXp = Object.values(qr).reduce((sum, value) => sum + Math.round(((value?.bestScore ?? 0) / 100) * 100), 0);

  return {
    activeCourses: allActiveCourses.slice(0, 3),
    courseProgress: cp,
    exData: ex,
    rmData: rm,
    qData: qr,
    stats: {
      activeCourses: allActiveCourses.length,
      completedLessons: completedLessonCount,
      streak: Math.min(Math.max(roadmapCounts.completed + completedLessonCount, roadmapCounts.completed > 0 ? 1 : 0), 30),
      xp: completedLessonCount * 45 + completedExCount * 60 + completedProjectCount * 180 + roadmapCounts.completed * 40 + quizXp,
    },
  };
}

// Build activity feed from all localStorage sources
function buildActivity() {
  const items: { type: string; text: string; time: string; icon: typeof Code2 }[] = [];

  // Completed exercises
  const exData = readJson<Record<string, { completed?: boolean }>>("sf_exercise_progress", {});
  const completedExIds = Object.entries(exData).filter(([, v]) => v?.completed).map(([k]) => k);
  for (const id of completedExIds.slice(-3).reverse()) {
    const ex = EXERCISES.find((e) => e.id === id);
    if (ex) items.push({ type: "exercise", text: `Esercizio completato: ${ex.title}`, time: "Recentemente", icon: Code2 });
  }

  // Completed quizzes
  const qData = readJson<Record<string, { attempts?: number; bestScore?: number }>>("sf_quiz_results", {});
  const completedQuizIds = Object.entries(qData).filter(([, v]) => (v?.attempts ?? 0) > 0).map(([k]) => k);
  for (const id of completedQuizIds.slice(-2).reverse()) {
    const quiz = QUIZZES.find((q) => q.id === id);
    const result = qData[id];
    if (quiz) items.push({ type: "quiz", text: `Quiz: ${quiz.title} — ${result?.bestScore ?? 0}%`, time: "Recentemente", icon: Trophy });
  }

  // Roadmap completions
  const rmData = readJson<Record<string, NodeStatus>>("sf_roadmap_status", {});
  const completedNodes = countRoadmapStatuses(mergeRoadmapStatuses(rmData)).completed;
  if (completedNodes > 0) {
    items.push({ type: "streak", text: `${completedNodes} tappe della roadmap completate`, time: "Recentemente", icon: CheckCircle2 });
  }

  // Enrolled courses
  const cData = readJson<Record<string, number>>("sf_course_progress", {});
  const enrolledSlugs = Object.keys(cData);
  for (const slug of enrolledSlugs.slice(-1)) {
    const course = MOCK_COURSES.find((c) => c.slug === slug);
    if (course) items.push({ type: "lesson", text: `Iscritto a: ${course.title}`, time: "Recentemente", icon: BookOpen });
  }

  if (items.length === 0) {
    // Default activity for new users
    return [
      { type: "lesson", text: "Benvenuto su StackForge! Inizia il tuo primo corso.", time: "Adesso", icon: BookOpen },
      { type: "badge", text: "Esplora la roadmap per pianificare il tuo percorso", time: "Suggerimento", icon: Award },
    ];
  }

  return items.slice(0, 5);
}

// Build suggested next items
function buildSuggested(courseProgress: Record<string, number>) {
  const inProgress = MOCK_COURSES.filter((c) => {
    const p = courseProgress[c.slug] ?? c.progress;
    return p > 0 && p < 100;
  });
  const notStarted = MOCK_COURSES.filter((c) => {
    const p = courseProgress[c.slug] ?? c.progress;
    return p === 0;
  });

  const candidates = [...inProgress.slice(0, 2), ...notStarted.slice(0, 1)];
  if (candidates.length === 0) return [];

  return candidates.map((c) => {
    const p = courseProgress[c.slug] ?? c.progress;
    return {
      title: c.title,
      course: c.technology,
      duration: `${Math.round(c.duration / c.lessons)} min`,
      type: p > 0 ? "Continua" : "Lezione",
      slug: c.slug,
    };
  });
}

// Build badge list from completed exercises + roadmap + quizzes
function buildBadges(
  exData: Record<string, { completed?: boolean }>,
  rmData: Record<string, NodeStatus>,
  qData: Record<string, { attempts?: number; bestScore?: number }>
): string[] {
  const badges: string[] = [];

  // Per-tech exercise badges
  const countByTech: Record<string, number> = {};
  for (const ex of EXERCISES) {
    if (exData[ex.id]?.completed) {
      countByTech[ex.technology] = (countByTech[ex.technology] ?? 0) + 1;
    }
  }
  for (const [tech, count] of Object.entries(countByTech)) {
    if (count >= 1) badges.push(`${tech} Starter`);
    if (count >= 3) badges.push(`${tech} Pro`);
  }

  // Roadmap badges
  const completedNodes = countRoadmapStatuses(mergeRoadmapStatuses(rmData)).completed;
  if (completedNodes >= 1) badges.push("Roadmap Explorer");
  if (completedNodes >= 6) badges.push("Full Stack Journey");

  // Quiz badges
  const completedQuizzes = Object.values(qData).filter((v) => (v?.attempts ?? 0) > 0).length;
  if (completedQuizzes >= 1) badges.push("Quiz Warrior");
  const perfectQuizzes = Object.values(qData).filter((v) => (v?.bestScore ?? 0) === 100).length;
  if (perfectQuizzes >= 1) badges.push("Perfetto!");

  return [...new Set(badges)].slice(0, 6);
}

export default function DashboardPage() {
  const { data: session } = useSession();
  const user = session?.user;

  const [dashboardStats, setDashboardStats] = useState({
    activeCourses: 0,
    completedLessons: 0,
    streak: 0,
    xp: 0,
  });
  const [activeCourses, setActiveCourses] = useState<ActiveCourse[]>([]);
  const [courseProgress, setCourseProgress] = useState<Record<string, number>>({});
  const [exData, setExData] = useState<Record<string, { completed?: boolean }>>({});
  const [rmData, setRmData] = useState<Record<string, NodeStatus>>({});
  const [qData, setQData] = useState<Record<string, { attempts?: number; bestScore?: number }>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let frameId = 0;

    const syncFromStorage = () => {
      const snapshot = getLocalDashboardSnapshot();
      setCourseProgress(snapshot.courseProgress);
      setExData(snapshot.exData);
      setRmData(snapshot.rmData);
      setQData(snapshot.qData);
      setActiveCourses(snapshot.activeCourses);
      setDashboardStats(snapshot.stats);
      setMounted(true);
    };

    frameId = window.requestAnimationFrame(syncFromStorage);
    window.addEventListener("storage", syncFromStorage);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("storage", syncFromStorage);
    };
  }, []);

  // Optionally enrich from API
  useEffect(() => {
    if (!session?.user?.id) return;

    const loadRemote = async () => {
      try {
        const [progressRes, leaderboardRes] = await Promise.all([
          fetch("/api/progress"),
          fetch("/api/leaderboard"),
        ]);

        if (progressRes.ok) {
          const data = await progressRes.json();
          const enrollments = Array.isArray(data.enrollments) ? data.enrollments : [];
          const completedLessons = Array.isArray(data.completedLessons) ? data.completedLessons.length : 0;
          const badges = Array.isArray(data.badges) ? data.badges.length : 0;

          const remoteActive = enrollments
            .map((e: { course?: { slug?: string }; progress?: number }) => {
              const found = MOCK_COURSES.find((c) => c.slug === e.course?.slug);
              if (!found) return null;
              return { ...found, progress: Math.round(Number(e.progress) || 0) };
            })
            .filter((c: ActiveCourse | null): c is ActiveCourse => c !== null)
            .slice(0, 3);

          if (remoteActive.length > 0) setActiveCourses(remoteActive);

          setDashboardStats((prev) => ({
            ...prev,
            activeCourses: Math.max(prev.activeCourses, enrollments.length),
            completedLessons: Math.max(prev.completedLessons, completedLessons),
            xp: Math.max(prev.xp, completedLessons * 45 + badges * 90),
          }));
        }

        if (leaderboardRes.ok) {
          const data = await leaderboardRes.json();
          if (data.currentUser) {
            setDashboardStats((prev) => ({
              ...prev,
              streak: Number(data.currentUser.streak) || prev.streak,
              xp: Number(data.currentUser.xp) || prev.xp,
            }));
          }
        }
      } catch {
        // keep local fallback
      }
    };

    void loadRemote();
  }, [session?.user?.id]);

  const stats = useMemo(() => ([
    { label: "Corsi Attivi", value: mounted ? String(dashboardStats.activeCourses) : "–", icon: BookOpen, color: "text-primary", bg: "bg-primary/10" },
    { label: "Lezioni Completate", value: mounted ? String(dashboardStats.completedLessons) : "–", icon: CheckCircle2, color: "text-success", bg: "bg-success/10" },
    { label: "Streak", value: mounted ? `${dashboardStats.streak} gg` : "–", icon: Flame, color: "text-orange-500", bg: "bg-orange-500/10" },
    { label: "XP Totali", value: mounted ? String(dashboardStats.xp) : "–", icon: Zap, color: "text-yellow-500", bg: "bg-yellow-500/10" },
  ]), [dashboardStats, mounted]);

  const recentActivity = useMemo(() => mounted ? buildActivity() : [], [mounted]);
  const suggestedNext = useMemo(() => mounted ? buildSuggested(courseProgress) : [], [mounted, courseProgress]);
  const badges = useMemo(() => mounted ? buildBadges(exData, rmData, qData) : [], [mounted, exData, rmData, qData]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div {...fadeUp} transition={{ duration: 0.3 }}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">
              Bentornato, {user?.name?.split(" ")[0] || "Developer"} 👋
            </h1>
            <p className="text-muted-foreground mt-1">
              Continua il tuo percorso di apprendimento.
            </p>
          </div>
          <Link href="/courses">
            <Button variant="gradient" className="gap-2">
              <Play className="h-4 w-4" />
              Continua a studiare
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-center gap-3">
                  <div className={`h-10 w-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </motion.div>

      {/* Continue studying + Activity */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Active courses */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="lg:col-span-2 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Corsi in Corso</h2>
            <Link href="/courses" className="text-sm text-primary hover:underline">
              Vedi tutti →
            </Link>
          </div>

          {mounted && activeCourses.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-muted-foreground">
                <BookOpen className="h-10 w-10 mx-auto mb-3 opacity-30" />
                <p className="mb-3">Non hai ancora iniziato nessun corso.</p>
                <Link href="/courses">
                  <Button variant="gradient" size="sm" className="gap-2">
                    Sfoglia i corsi <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col gap-3">
              {activeCourses.map((course) => (
                <Link key={course.id} href={`/courses/${course.slug}`}>
                  <Card className="group cursor-pointer hover:shadow-lg hover:border-primary/20 transition-all duration-200">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-4">
                        <div className="h-14 w-14 rounded-xl bg-linear-to-br from-primary/20 to-purple-500/20 flex items-center justify-center shrink-0">
                          <Code2 className="h-7 w-7 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold truncate group-hover:text-primary transition-colors">
                              {course.title}
                            </h3>
                            <Badge variant={course.level === "BEGINNER" ? "success" : "warning"} className="shrink-0">
                              {LEVELS[course.level].label}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {course.technology} · {course.modules} moduli · {course.lessons} lezioni
                          </p>
                          <div className="flex items-center gap-3">
                            <Progress value={course.progress} className="flex-1 h-2" />
                            <span className="text-sm font-medium text-primary">{course.progress}%</span>
                          </div>
                        </div>
                        <Button variant="ghost" size="icon" className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          {/* Suggested next */}
          {suggestedNext.length > 0 && (
            <div className="mt-6">
              <h2 className="text-lg font-semibold mb-4">Consigliati per Te</h2>
              <div className="grid sm:grid-cols-3 gap-3">
                {suggestedNext.map((item) => (
                  <Link key={item.slug} href={`/courses/${item.slug}`}>
                    <Card className="cursor-pointer hover:shadow-md hover:border-primary/20 transition-all">
                      <CardContent className="p-4">
                        <Badge variant="secondary" className="mb-2 text-xs">{item.type}</Badge>
                        <h4 className="font-medium text-sm mb-1 line-clamp-1">{item.title}</h4>
                        <p className="text-xs text-muted-foreground">{item.course}</p>
                        <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {item.duration}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Activity feed */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          <Card className="h-fit">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Attività Recente
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentActivity.map((activity, i) => {
                const Icon = activity.icon;
                return (
                  <div key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors">
                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium leading-snug">{activity.text}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Badges */}
          <Card className="mt-4">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                Badge Ottenuti
              </CardTitle>
            </CardHeader>
            <CardContent>
              {mounted && badges.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Completa esercizi e quiz per ottenere i tuoi primi badge!
                </p>
              ) : (
                <div className="flex gap-2 flex-wrap">
                  {(mounted ? badges : []).map((badge) => (
                    <div
                      key={badge}
                      className="h-14 w-14 rounded-xl bg-linear-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center"
                      title={badge}
                    >
                      <Brain className="h-6 w-6 text-yellow-500" />
                    </div>
                  ))}
                </div>
              )}
              {mounted && badges.length > 0 && (
                <p className="text-xs text-muted-foreground mt-3">
                  {badges.length} badge guadagnati
                </p>
              )}
              <Link href="/profile" className="text-sm text-primary hover:underline mt-3 inline-block">
                Vedi profilo completo →
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
