"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  User, Mail, Calendar, Trophy, Zap, Flame, BookOpen, Code2,
  FolderGit2, Brain, Award, Clock, Star, Edit3,
  Github, Linkedin, Globe, MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useSession } from "next-auth/react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { MOCK_COURSES, MOCK_PROJECTS } from "@/lib/constants";
import { EXERCISES } from "@/lib/exercises-data";
import { QUIZZES } from "@/lib/quizzes-data";

// ─── localStorage helpers ───
function readJson<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback; }
  catch { return fallback; }
}

const PROFILE_KEY = "sf_profile_data";
const AVATAR_KEY  = "sf_user_avatar";

const DEFAULT_PROFILE = {
  bio: "Full Stack developer in formazione. Appassionato di tecnologie web moderne.",
  location: "Italia",
  joinedDate: new Date().toLocaleDateString("it-IT", { month: "long", year: "numeric" }),
  links: { github: "", linkedin: "", website: "" },
};

// ─── Badge definitions ───
const BADGE_DEFS = [
  { name: "Primo Passo",    description: "Iscriviti al primo corso",            icon: "🎯", check: (s: Stats) => s.coursesInProgress + s.coursesCompleted >= 1 },
  { name: "Streak Master",  description: "Completa 7 esercizi",                 icon: "🔥", check: (s: Stats) => s.exercisesCompleted >= 7 },
  { name: "Code Ninja",     description: "Completa 10 esercizi",                icon: "⚡", check: (s: Stats) => s.exercisesCompleted >= 10 },
  { name: "Quiz Pro",       description: "Ottieni 100% in un quiz",             icon: "🧠", check: (s: Stats) => s.perfectQuizzes >= 1 },
  { name: "Full Stack",     description: "Completa un progetto",                icon: "🚀", check: (s: Stats) => s.projectsCompleted >= 1 },
  { name: "Roadmap Hero",   description: "Completa 3 tappe della roadmap",      icon: "🗺️", check: (s: Stats) => s.roadmapCompleted >= 3 },
  { name: "Speed Coder",    description: "Completa 5 esercizi",                 icon: "💨", check: (s: Stats) => s.exercisesCompleted >= 5 },
  { name: "Perfectionist",  description: "Score 100% in 3 quiz",                icon: "💎", check: (s: Stats) => s.perfectQuizzes >= 3 },
];

interface Stats {
  coursesCompleted: number;
  coursesInProgress: number;
  exercisesCompleted: number;
  projectsCompleted: number;
  quizzesPassed: number;
  perfectQuizzes: number;
  totalHours: number;
  avgScore: number;
  xp: number;
  roadmapCompleted: number;
}

function computeStats(): Stats {
  const exData   = readJson<Record<string, { completed?: boolean }>>("sf_exercise_progress", {});
  const projData = readJson<Record<string, boolean[]>>("sf_project_progress", {});
  const quizData = readJson<Record<string, { attempts?: number; bestScore?: number }>>("sf_quiz_results", {});
  const courseData = readJson<Record<string, number>>("sf_course_progress", {});
  const rmData   = readJson<Record<string, string>>("sf_roadmap_status", {});

  const completedExIds = Object.entries(exData).filter(([, v]) => v?.completed).map(([k]) => k);
  const exercisesCompleted = completedExIds.length;

  const xpFromEx = completedExIds.reduce((s, id) => {
    const ex = EXERCISES.find((e) => e.id === id);
    return s + (ex?.points ?? 30);
  }, 0);

  const allQuizResults = Object.entries(quizData).filter(([, v]) => (v?.attempts ?? 0) > 0);
  const quizzesPassed  = allQuizResults.filter(([, v]) => (v?.bestScore ?? 0) >= 60).length;
  const perfectQuizzes = allQuizResults.filter(([, v]) => (v?.bestScore ?? 0) === 100).length;
  const avgScore       = allQuizResults.length > 0
    ? Math.round(allQuizResults.reduce((s, [, v]) => s + (v?.bestScore ?? 0), 0) / allQuizResults.length)
    : 0;
  const quizXp = allQuizResults.reduce((s, [, v]) => s + Math.round(((v?.bestScore ?? 0) / 100) * 10), 0);

  const projectsCompleted = Object.entries(projData).filter(([slug, steps]) => {
    const proj = MOCK_PROJECTS.find((p) => p.slug === slug);
    if (!proj) return false;
    const totalSteps = Math.round(proj.duration / 30);
    return steps.filter(Boolean).length >= totalSteps;
  }).length;

  const coursesCompleted  = Object.entries(courseData).filter(([, p]) => p >= 100).length;
  const coursesInProgress = Object.entries(courseData).filter(([, p]) => p > 0 && p < 100).length;

  const roadmapCompleted = Object.values(rmData).filter((v) => v === "completed").length;

  const totalHours = Math.round(
    (exercisesCompleted * 20 + allQuizResults.length * 15 + projectsCompleted * 60) / 60
  );

  const xp = xpFromEx + quizXp + roadmapCompleted * 50 + projectsCompleted * 100;

  return {
    coursesCompleted, coursesInProgress, exercisesCompleted,
    projectsCompleted, quizzesPassed, perfectQuizzes,
    totalHours, avgScore, xp, roadmapCompleted,
  };
}

function computeTechProgress() {
  const exData = readJson<Record<string, { completed?: boolean }>>("sf_exercise_progress", {});
  const techMap: Record<string, { completed: number; total: number; color: string }> = {};

  const TECH_COLORS: Record<string, string> = {
    HTML: "#e34f26", CSS: "#1572b6", JavaScript: "#f7df1e", TypeScript: "#3178c6",
    PHP: "#777bb4", "Node.js": "#339933", React: "#61dafb", "Next.js": "#000000",
    "Vue.js": "#4fc08d", Angular: "#dd0031", PostgreSQL: "#4169e1", MongoDB: "#47a248",
  };

  for (const ex of EXERCISES) {
    if (!techMap[ex.technology]) {
      techMap[ex.technology] = { completed: 0, total: 0, color: TECH_COLORS[ex.technology] ?? "#6366f1" };
    }
    techMap[ex.technology].total++;
    if (exData[ex.id]?.completed) techMap[ex.technology].completed++;
  }

  return Object.entries(techMap)
    .map(([name, { completed, total, color }]) => ({
      name,
      progress: total > 0 ? Math.round((completed / total) * 100) : 0,
      completed,
      total,
      color,
    }))
    .filter((t) => t.total > 0)
    .sort((a, b) => b.progress - a.progress);
}

function buildActivity() {
  const items: { action: string; detail: string; time: string; icon: typeof Code2 }[] = [];

  const exData = readJson<Record<string, { completed?: boolean }>>("sf_exercise_progress", {});
  const completedExIds = Object.entries(exData).filter(([, v]) => v?.completed).map(([k]) => k);
  for (const id of completedExIds.slice(-3).reverse()) {
    const ex = EXERCISES.find((e) => e.id === id);
    if (ex) items.push({ action: "Esercizio completato", detail: ex.title, time: "Recentemente", icon: Code2 });
  }

  const quizData = readJson<Record<string, { attempts?: number; bestScore?: number }>>("sf_quiz_results", {});
  for (const [id, v] of Object.entries(quizData).filter(([, v]) => (v?.attempts ?? 0) > 0).slice(-2).reverse()) {
    const quiz = QUIZZES.find((q) => q.id === id);
    if (quiz) items.push({ action: "Quiz completato", detail: `${quiz.title} — ${v.bestScore}%`, time: "Recentemente", icon: Brain });
  }

  const courseData = readJson<Record<string, number>>("sf_course_progress", {});
  for (const [slug] of Object.entries(courseData).slice(-1)) {
    const course = MOCK_COURSES.find((c) => c.slug === slug);
    if (course) items.push({ action: "Corso avviato", detail: course.title, time: "Recentemente", icon: BookOpen });
  }

  const projData = readJson<Record<string, boolean[]>>("sf_project_progress", {});
  for (const [slug, steps] of Object.entries(projData).slice(-1)) {
    const proj = MOCK_PROJECTS.find((p) => p.slug === slug);
    if (proj) {
      const done = steps.filter(Boolean).length;
      items.push({ action: "Progetto aggiornato", detail: `${proj.title} — Step ${done}/${steps.length}`, time: "Recentemente", icon: FolderGit2 });
    }
  }

  if (items.length === 0) {
    return [
      { action: "Benvenuto!", detail: "Inizia il tuo percorso su StackForge", time: "Adesso", icon: Star },
    ];
  }

  return items.slice(0, 8);
}

export default function ProfilePage() {
  const { data: session } = useSession();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [mounted, setMounted] = useState(false);

  const [profileExtra, setProfileExtra] = useState(DEFAULT_PROFILE);
  const [editBuffer, setEditBuffer] = useState(DEFAULT_PROFILE);
  const [avatarSrc, setAvatarSrc] = useState<string | null>(null);
  const [stats, setStats] = useState<Stats>({
    coursesCompleted: 0, coursesInProgress: 0, exercisesCompleted: 0,
    projectsCompleted: 0, quizzesPassed: 0, perfectQuizzes: 0,
    totalHours: 0, avgScore: 0, xp: 0, roadmapCompleted: 0,
  });
  const [techProgress, setTechProgress] = useState<ReturnType<typeof computeTechProgress>>([]);
  const [activity, setActivity] = useState<ReturnType<typeof buildActivity>>([]);

  useEffect(() => {
    const stored = readJson<Partial<typeof DEFAULT_PROFILE>>(PROFILE_KEY, {});
    const merged = { ...DEFAULT_PROFILE, ...stored, links: { ...DEFAULT_PROFILE.links, ...(stored.links ?? {}) } };
    setProfileExtra(merged);
    setEditBuffer(merged);
    setAvatarSrc(localStorage.getItem(AVATAR_KEY));
    setStats(computeStats());
    setTechProgress(computeTechProgress());
    setActivity(buildActivity());
    setMounted(true);
  }, []);

  const profileName    = session?.user?.name  || "Developer";
  const profileEmail   = session?.user?.email || "";
  const profileInitials = profileName.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  const XP_PER_LEVEL = 1000;
  const level      = Math.max(1, Math.floor(stats.xp / XP_PER_LEVEL) + 1);
  const xpToNext   = level * XP_PER_LEVEL;
  const levelLabel = level <= 2 ? "Principiante" : level <= 5 ? "Intermedio" : "Avanzato";
  const levelProgress = Math.round(((stats.xp % XP_PER_LEVEL) / XP_PER_LEVEL) * 100);

  const badges = useMemo(() => BADGE_DEFS.map((b) => ({
    ...b,
    earned: b.check(stats),
    date: b.check(stats) ? "Recentemente" : null,
  })), [stats]);

  const earnedBadges = badges.filter((b) => b.earned).length;

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const next = { ...profileExtra, ...editBuffer };
      localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
      setProfileExtra(next);
      await fetch("/api/user/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: session?.user?.name, bio: editBuffer.bio }),
      }).catch(() => {});
      setIsEditOpen(false);
      toast({ title: "Profilo aggiornato", description: "Le modifiche sono state salvate." });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              {/* Avatar */}
              <div className="relative shrink-0">
                {avatarSrc ? (
                  <img src={avatarSrc} alt="Avatar" className="h-24 w-24 rounded-2xl object-cover" />
                ) : (
                  <div className="h-24 w-24 rounded-2xl bg-linear-to-br from-primary to-purple-500 flex items-center justify-center text-white text-3xl font-bold">
                    {profileInitials}
                  </div>
                )}
                <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-green-500 border-2 border-background" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h1 className="text-2xl font-bold">{profileName}</h1>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mt-1">
                      {profileEmail && <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{profileEmail}</span>}
                      {profileExtra.location && <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{profileExtra.location}</span>}
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />Iscritto da {profileExtra.joinedDate}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2 hidden sm:flex shrink-0" onClick={() => { setEditBuffer(profileExtra); setIsEditOpen(true); }}>
                    <Edit3 className="h-4 w-4" /> Modifica
                  </Button>
                </div>

                {profileExtra.bio && (
                  <p className="text-sm text-muted-foreground mb-4 max-w-2xl">{profileExtra.bio}</p>
                )}

                {/* XP / Level bar */}
                <div className="space-y-1.5 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Badge variant="info">Livello {level} · {levelLabel}</Badge>
                      <span className="font-medium">{mounted ? stats.xp : "–"} XP</span>
                    </div>
                    <span className="text-muted-foreground text-xs">{xpToNext} XP per il livello {level + 1}</span>
                  </div>
                  <Progress value={mounted ? levelProgress : 0} className="h-2.5" />
                </div>

                {/* Quick stats + links */}
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-1.5 text-sm">
                    <Flame className="h-4 w-4 text-orange-500" />
                    <span className="font-semibold">{mounted ? stats.exercisesCompleted + stats.roadmapCompleted : "–"}</span>
                    <span className="text-muted-foreground">attività</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm">
                    <Trophy className="h-4 w-4 text-yellow-500" />
                    <span className="font-semibold">{mounted ? earnedBadges : "–"}</span>
                    <span className="text-muted-foreground">badge</span>
                  </div>
                  {(profileExtra.links.github || profileExtra.links.linkedin || profileExtra.links.website) && (
                    <>
                      <Separator orientation="vertical" className="h-4" />
                      <div className="flex items-center gap-2">
                        {profileExtra.links.github && (
                          <a href={`https://github.com/${profileExtra.links.github}`} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Github className="h-4 w-4" /></a>
                        )}
                        {profileExtra.links.linkedin && (
                          <a href={`https://linkedin.com/in/${profileExtra.links.linkedin}`} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Linkedin className="h-4 w-4" /></a>
                        )}
                        {profileExtra.links.website && (
                          <a href={`https://${profileExtra.links.website}`} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Globe className="h-4 w-4" /></a>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabs */}
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Panoramica</TabsTrigger>
          <TabsTrigger value="skills">Competenze</TabsTrigger>
          <TabsTrigger value="badges">Badge</TabsTrigger>
          <TabsTrigger value="activity">Attività</TabsTrigger>
        </TabsList>

        {/* ── Overview ── */}
        <TabsContent value="overview" className="space-y-6 mt-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Corsi completati",  value: mounted ? stats.coursesCompleted  : "–", icon: BookOpen,   color: "text-green-500" },
              { label: "Esercizi",          value: mounted ? stats.exercisesCompleted : "–", icon: Code2,      color: "text-blue-500" },
              { label: "Progetti",          value: mounted ? stats.projectsCompleted  : "–", icon: FolderGit2, color: "text-purple-500" },
              { label: "Ore di studio",     value: mounted ? stats.totalHours         : "–", icon: Clock,      color: "text-orange-500" },
            ].map((stat) => (
              <Card key={stat.label}>
                <CardContent className="p-4 text-center">
                  <stat.icon className={`h-6 w-6 ${stat.color} mx-auto mb-2`} />
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Activity */}
            <Card>
              <CardHeader><CardTitle className="text-base">Attività recente</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {(mounted ? activity : []).map((a, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <a.icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{a.action}</p>
                      <p className="text-xs text-muted-foreground">{a.detail} · {a.time}</p>
                    </div>
                  </div>
                ))}
                {mounted && activity.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">Nessuna attività ancora. Inizia un corso!</p>
                )}
              </CardContent>
            </Card>

            {/* Badges preview */}
            <Card>
              <CardHeader><CardTitle className="text-base">Badge ottenuti ({mounted ? earnedBadges : "–"}/{BADGE_DEFS.length})</CardTitle></CardHeader>
              <CardContent>
                {mounted && earnedBadges === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">Completa esercizi e quiz per sbloccare i badge!</p>
                ) : (
                  <div className="grid grid-cols-4 gap-3">
                    {(mounted ? badges : []).filter((b) => b.earned).map((badge) => (
                      <div key={badge.name} className="text-center" title={badge.description}>
                        <div className="text-3xl mb-1">{badge.icon}</div>
                        <p className="text-[10px] font-medium truncate">{badge.name}</p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ── Skills ── */}
        <TabsContent value="skills" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Progresso per tecnologia</CardTitle>
              <p className="text-xs text-muted-foreground">Calcolato dagli esercizi completati</p>
            </CardHeader>
            <CardContent className="space-y-5">
              {mounted && techProgress.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-6">
                  Completa degli esercizi per vedere il tuo progresso per tecnologia.
                </p>
              )}
              {(mounted ? techProgress : []).map((tech) => (
                <div key={tech.name} className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full" style={{ background: tech.color }} />
                      <span className="font-medium">{tech.name}</span>
                    </div>
                    <span className="text-muted-foreground">{tech.completed}/{tech.total} esercizi · {tech.progress}%</span>
                  </div>
                  <Progress value={tech.progress} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ── Badges ── */}
        <TabsContent value="badges" className="mt-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {(mounted ? badges : BADGE_DEFS.map((b) => ({ ...b, earned: false, date: null }))).map((badge) => (
              <Card key={badge.name} className={`${!badge.earned ? "opacity-40 grayscale" : ""} transition-all hover:shadow-md`}>
                <CardContent className="p-5 text-center">
                  <div className="text-4xl mb-3">{badge.icon}</div>
                  <h3 className="font-semibold text-sm mb-1">{badge.name}</h3>
                  <p className="text-xs text-muted-foreground mb-2">{badge.description}</p>
                  {badge.earned ? (
                    <Badge variant="success" className="text-xs">Ottenuto</Badge>
                  ) : (
                    <Badge variant="outline" className="text-xs">Non ottenuto</Badge>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* ── Activity ── */}
        <TabsContent value="activity" className="mt-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              {(mounted ? activity : []).map((a, i) => (
                <div key={i} className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <a.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{a.action}</p>
                    <p className="text-xs text-muted-foreground">{a.detail}</p>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">{a.time}</span>
                </div>
              ))}
              {mounted && activity.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-8">Nessuna attività ancora registrata.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Modifica profilo</DialogTitle>
            <DialogDescription>Aggiorna bio, posizione e link del tuo profilo.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="profile-bio">Bio</Label>
              <textarea
                id="profile-bio"
                value={editBuffer.bio}
                onChange={(e) => setEditBuffer((p) => ({ ...p, bio: e.target.value }))}
                rows={3}
                maxLength={200}
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm resize-none"
              />
              <p className="text-xs text-muted-foreground text-right">{editBuffer.bio.length}/200</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="profile-location">Posizione</Label>
              <Input id="profile-location" value={editBuffer.location} onChange={(e) => setEditBuffer((p) => ({ ...p, location: e.target.value }))} />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="profile-github">GitHub</Label>
                <Input id="profile-github" placeholder="username" value={editBuffer.links.github} onChange={(e) => setEditBuffer((p) => ({ ...p, links: { ...p.links, github: e.target.value } }))} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="profile-linkedin">LinkedIn</Label>
                <Input id="profile-linkedin" placeholder="username" value={editBuffer.links.linkedin} onChange={(e) => setEditBuffer((p) => ({ ...p, links: { ...p.links, linkedin: e.target.value } }))} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="profile-website">Sito</Label>
                <Input id="profile-website" placeholder="miosito.dev" value={editBuffer.links.website} onChange={(e) => setEditBuffer((p) => ({ ...p, links: { ...p.links, website: e.target.value } }))} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>Annulla</Button>
            <Button onClick={handleSave} disabled={isSaving}>{isSaving ? "Salvataggio..." : "Salva profilo"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
