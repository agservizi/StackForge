"use client";

import { use, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChevronLeft, ChevronRight,
  Clock, CheckCircle2, Heart, Share2, Code2, Lightbulb,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getLessonContent } from "@/lib/lessons-data";

const LESSON_IDS = ["l1","l2","l3","l4","l5","l6","l7","l8","l9","l10","l11","l12","l13"];
const STORAGE_KEY = "sf_lesson_completed";

function getCompleted(): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch { return {}; }
}

export default function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; lessonId: string }>;
}) {
  const { slug, lessonId } = use(params);
  const lesson = getLessonContent(slug, lessonId);
  const [completed, setCompleted] = useState(() => {
    const all = getCompleted();
    return !!all[`${slug}:${lessonId}`];
  });

  const currentIdx = LESSON_IDS.indexOf(lessonId);
  const prevId = currentIdx > 0 ? LESSON_IDS[currentIdx - 1] : null;
  const nextId = currentIdx < LESSON_IDS.length - 1 ? LESSON_IDS[currentIdx + 1] : null;

  const toggleComplete = () => {
    const all = getCompleted();
    const key = `${slug}:${lessonId}`;
    if (all[key]) { delete all[key]; setCompleted(false); }
    else { all[key] = true; setCompleted(true); }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  };

  const typeVariant = {
    Teoria: "secondary" as const,
    Pratica: "info" as const,
    Progetto: "warning" as const,
    Quiz: "destructive" as const,
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
        <Link href="/courses" className="hover:text-primary transition-colors">Corsi</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={`/courses/${slug}`} className="hover:text-primary transition-colors capitalize">
          {slug.replace(/-/g, " ")}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground font-medium">{lesson.title}</span>
      </div>

      {/* Lesson content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card>
          <CardContent className="p-8">
            <div className="flex items-center gap-2 mb-4">
              <Badge variant={typeVariant[lesson.type]}>{lesson.type}</Badge>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3" /> {lesson.duration} min
              </span>
              {completed && (
                <Badge variant="success" className="ml-auto gap-1">
                  <CheckCircle2 className="h-3 w-3" /> Completata
                </Badge>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold mb-6">
              {lesson.title}
            </h1>

            {/* Dynamic content */}
            <div className="prose prose-sm dark:prose-invert max-w-none space-y-6">
              {lesson.content.map((block, i) => {
                switch (block.kind) {
                  case "text":
                    return <p key={i} className="text-muted-foreground leading-relaxed">{block.value}</p>;
                  case "heading":
                    return <h2 key={i}>{block.value}</h2>;
                  case "code":
                    return (
                      <div key={i} className="rounded-xl bg-[#0d1117] p-5 overflow-x-auto border border-border/50">
                        <pre className="text-sm"><code className="text-green-400">{block.value}</code></pre>
                      </div>
                    );
                  case "tip":
                    return (
                      <div key={i} className="rounded-xl bg-primary/5 border border-primary/20 p-5">
                        <h4 className="flex items-center gap-2 text-primary font-semibold">
                          <Lightbulb className="h-4 w-4" /> Suggerimento
                        </h4>
                        <p className="text-sm text-muted-foreground mt-2">{block.value}</p>
                      </div>
                    );
                  case "list":
                    return (
                      <ul key={i}>
                        {block.value.split("|").map((item, j) => (
                          <li key={j}>{item}</li>
                        ))}
                      </ul>
                    );
                  default:
                    return null;
                }
              })}
            </div>

            {/* Actions */}
            <Separator className="my-8" />

            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground">
                  <Heart className="h-4 w-4" /> Salva
                </Button>
                <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground">
                  <Share2 className="h-4 w-4" /> Condividi
                </Button>
              </div>

              <Button
                variant={completed ? "outline" : "gradient"}
                className="gap-2"
                onClick={toggleComplete}
              >
                <CheckCircle2 className="h-4 w-4" />
                {completed ? "Completata ✓" : "Segna come completata"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4">
        {prevId ? (
          <Link href={`/courses/${slug}/lessons/${prevId}`}>
            <Button variant="outline" className="gap-2">
              <ChevronLeft className="h-4 w-4" />
              Lezione precedente
            </Button>
          </Link>
        ) : (
          <Link href={`/courses/${slug}`}>
            <Button variant="outline" className="gap-2">
              <ChevronLeft className="h-4 w-4" />
              Torna al corso
            </Button>
          </Link>
        )}
        {nextId ? (
          <Link href={`/courses/${slug}/lessons/${nextId}`}>
            <Button variant="outline" className="gap-2">
              Lezione successiva
              <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        ) : (
          <Link href={`/courses/${slug}`}>
            <Button variant="gradient" className="gap-2">
              Completa il corso
              <CheckCircle2 className="h-4 w-4" />
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
