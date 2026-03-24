"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft, BookOpen, Code2, Terminal, Lightbulb,
  CheckCircle2, ExternalLink, Zap, Brain, FolderGit2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { TECHNOLOGIES } from "@/lib/constants";
import { TECH_LOGO_MAP } from "@/lib/tech-logos";
import { getTechStats, getTechOverview } from "@/lib/technologies-data";

export default function TechnologyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const tech = TECHNOLOGIES.find((t) => t.slug === slug) || TECHNOLOGIES[0];
  const { courses, exercises, quizzes, projects, totalLessons } = getTechStats(tech.slug);
  const overview = getTechOverview(tech.slug, tech.name);

  const difficultyColors = {
    Principiante: "success",
    Intermedio: "warning",
    Avanzato: "destructive",
    BEGINNER: "success",
    INTERMEDIATE: "warning",
    ADVANCED: "destructive",
  } as const;

  return (
    <div className="space-y-8">
      <Link href="/technologies" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
        <ArrowLeft className="h-4 w-4" /> Torna alle tecnologie
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-4 mb-4">
          <div className="h-16 w-16 flex items-center justify-center">
            {TECH_LOGO_MAP[tech.slug] ? (
              <img
                src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${TECH_LOGO_MAP[tech.slug]}.svg`}
                alt={tech.name}
                width={64}
                height={64}
                className="h-16 w-16 object-contain"
              />
            ) : (
              <div
                className="h-16 w-16 rounded-2xl flex items-center justify-center text-white font-bold text-2xl"
                style={{ background: tech.color }}
              >
                {tech.name[0]}
              </div>
            )}
          </div>
          <div>
            <h1 className="text-3xl font-bold">{tech.name}</h1>
            <p className="text-muted-foreground">{tech.description}</p>
          </div>
        </div>
      </motion.div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Panoramica</TabsTrigger>
          <TabsTrigger value="courses">Corsi ({courses.length})</TabsTrigger>
          <TabsTrigger value="exercises">Esercizi ({exercises.length})</TabsTrigger>
          <TabsTrigger value="projects">Progetti ({projects.length})</TabsTrigger>
          <TabsTrigger value="resources">Risorse</TabsTrigger>
        </TabsList>

        {/* ─── PANORAMICA ─── */}
        <TabsContent value="overview" className="space-y-6 mt-6">
          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: BookOpen, value: courses.length, label: "Corsi", sub: `${totalLessons} lezioni`, color: "text-blue-500", bg: "bg-blue-500/10" },
              { icon: Terminal, value: exercises.length, label: "Esercizi", sub: "Pratica guidata", color: "text-emerald-500", bg: "bg-emerald-500/10" },
              { icon: FolderGit2, value: projects.length, label: "Progetti", sub: "Applicazione reale", color: "text-orange-500", bg: "bg-orange-500/10" },
              { icon: Brain, value: quizzes.length, label: "Quiz", sub: "Verifica competenze", color: "text-purple-500", bg: "bg-purple-500/10" },
            ].map((stat) => (
              <Card key={stat.label} className="border-0 shadow-sm">
                <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                  <div className={`h-12 w-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div>
                    <span className="text-2xl font-bold">{stat.value}</span>
                    <span className="text-sm font-medium ml-1">{stat.label}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{stat.sub}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Introduzione */}
          <Card className="overflow-hidden">
            <div className="h-1.5 w-full" style={{ background: tech.color }} />
            <CardContent className="p-6">
              <div className="flex items-start gap-3 mb-3">
                <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Introduzione a {tech.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{overview.intro}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Perché imparare + Cosa imparerai — side by side */}
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-8 w-8 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                    <Zap className="h-4 w-4 text-yellow-500" />
                  </div>
                  <h3 className="font-semibold">Perché imparare {tech.name}?</h3>
                </div>
                <ul className="space-y-3">
                  {overview.whyLearn.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-muted-foreground leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-8 w-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <Lightbulb className="h-4 w-4 text-blue-500" />
                  </div>
                  <h3 className="font-semibold">Cosa imparerai</h3>
                </div>
                <ul className="space-y-3">
                  {overview.whatYouLearn.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <Code2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Esempio di codice */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <Code2 className="h-4 w-4 text-green-500" />
                </div>
                <h3 className="font-semibold">Esempio di codice {tech.name}</h3>
              </div>
              <div className="rounded-xl bg-[#0d1117] p-5 overflow-x-auto">
                <pre className="text-sm leading-relaxed">
                  <code className="text-green-400">{overview.codeExample}</code>
                </pre>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ─── CORSI ─── */}
        <TabsContent value="courses" className="mt-6">
          {courses.length === 0 ? (
            <Card>
              <CardContent className="p-10 text-center text-muted-foreground">
                <BookOpen className="h-10 w-10 mx-auto mb-3 opacity-50" />
                <p>Nessun corso disponibile per {tech.name} al momento.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col gap-4">
              {courses.map((course) => (
                <Link key={course.id} href={`/courses/${course.slug}`} className="block">
                  <Card className="cursor-pointer hover:shadow-md hover:border-primary/20 transition-all">
                    <CardContent className="p-6 flex items-center gap-5">
                      <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <BookOpen className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate">{course.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{course.excerpt}</p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <Badge variant={difficultyColors[course.level] || "secondary"} className="text-xs">
                          {course.level === "BEGINNER" ? "Principiante" : course.level === "INTERMEDIATE" ? "Intermedio" : "Avanzato"}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{course.lessons} lezioni</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>

        {/* ─── ESERCIZI ─── */}
        <TabsContent value="exercises" className="mt-6">
          {exercises.length === 0 ? (
            <Card>
              <CardContent className="p-10 text-center text-muted-foreground">
                <Terminal className="h-10 w-10 mx-auto mb-3 opacity-50" />
                <p>Nessun esercizio disponibile per {tech.name} al momento.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col gap-4">
              {exercises.map((ex) => (
                <Link key={ex.id} href={`/exercises/${ex.id}`} className="block">
                  <Card className="cursor-pointer hover:shadow-md hover:border-primary/20 transition-all">
                    <CardContent className="p-6 flex items-center gap-5">
                      <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <Terminal className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">{ex.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{ex.description}</p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <Badge variant={difficultyColors[ex.difficulty]} className="text-xs">{ex.difficulty}</Badge>
                        <span className="text-sm font-bold text-primary">{ex.points} XP</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}

              {quizzes.length > 0 && (
                <>
                  <Separator className="my-2" />
                  <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Quiz correlati</h3>
                  {quizzes.map((quiz) => (
                    <Link key={quiz.id} href="/quiz" className="block">
                      <Card className="cursor-pointer hover:shadow-md hover:border-primary/20 transition-all">
                        <CardContent className="p-6 flex items-center gap-5">
                          <div className="h-11 w-11 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0">
                            <Brain className="h-5 w-5 text-purple-500" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium truncate">{quiz.title}</h3>
                            <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{quiz.description}</p>
                          </div>
                          <Badge variant={difficultyColors[quiz.difficulty]} className="text-xs">{quiz.difficulty}</Badge>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </>
              )}
            </div>
          )}
        </TabsContent>

        {/* ─── PROGETTI ─── */}
        <TabsContent value="projects" className="mt-6">
          {projects.length === 0 ? (
            <Card>
              <CardContent className="p-10 text-center text-muted-foreground">
                <FolderGit2 className="h-10 w-10 mx-auto mb-3 opacity-50" />
                <p>Nessun progetto disponibile per {tech.name} al momento.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col gap-4">
              {projects.map((project) => (
                <Link key={project.id} href={`/projects/${project.slug}`} className="block">
                  <Card className="cursor-pointer hover:shadow-md hover:border-primary/20 transition-all">
                    <CardContent className="p-6 flex items-center gap-5">
                      <div className="h-11 w-11 rounded-xl bg-orange-500/10 flex items-center justify-center shrink-0">
                        <FolderGit2 className="h-5 w-5 text-orange-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">{project.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{project.description}</p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <Badge variant={difficultyColors[project.difficulty] || "secondary"} className="text-xs">
                          {project.difficulty === "BEGINNER" ? "Principiante" : project.difficulty === "INTERMEDIATE" ? "Intermedio" : "Avanzato"}
                        </Badge>
                        <div className="flex gap-1.5">
                          {project.stack.slice(0, 3).map((s) => (
                            <Badge key={s} variant="outline" className="text-[10px] px-2">{s}</Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>

        {/* ─── RISORSE ─── */}
        <TabsContent value="resources" className="space-y-4 mt-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-5">Risorse consigliate per {tech.name}</h3>
              <div className="space-y-2">
                {overview.resources.map((res) => (
                  <a
                    key={res.title}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 px-4 py-3.5 rounded-xl hover:bg-accent/50 transition-colors"
                  >
                    <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <ExternalLink className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium flex-1">{res.title}</span>
                    <Badge variant="outline" className="text-xs">{res.type}</Badge>
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
