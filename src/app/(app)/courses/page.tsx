"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search, BookOpen, Clock, Star,
  Grid3X3, List, ArrowRight, CheckCircle2, PlayCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { MOCK_COURSES, LEVELS, COURSE_CATEGORIES } from "@/lib/constants";

const levels = ["Tutti", "Base", "Intermedio", "Avanzato"];

const STORAGE_KEY = "sf_course_progress";

function loadCourseProgress(): Record<string, number> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("tutti");
  const [selectedLevel, setSelectedLevel] = useState("Tutti");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [courseProgress, setCourseProgress] = useState<Record<string, number>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setCourseProgress(loadCourseProgress());
    setMounted(true);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setCourseProgress(loadCourseProgress());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const coursesWithProgress = useMemo(() => MOCK_COURSES.map((c) => ({
    ...c,
    progress: courseProgress[c.slug] ?? c.progress,
  })), [courseProgress]);

  const filterCourses = (list: typeof coursesWithProgress) =>
    list.filter((course) => {
      const matchSearch =
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.technology.toLowerCase().includes(search.toLowerCase()) ||
        course.description.toLowerCase().includes(search.toLowerCase());
      const matchLevel = selectedLevel === "Tutti" || LEVELS[course.level].label === selectedLevel;
      const matchCategory = selectedCategory === "tutti" || course.category === selectedCategory;
      return matchSearch && matchLevel && matchCategory;
    });

  const allCourses = filterCourses(coursesWithProgress);
  const enrolledCourses = filterCourses(coursesWithProgress.filter((c) => c.progress > 0));
  const completedCourses = filterCourses(coursesWithProgress.filter((c) => c.progress >= 100));

  const CourseGrid = ({ courses }: { courses: typeof coursesWithProgress }) => (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {courses.map((course, i) => (
        <motion.div
          key={course.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
        >
          <Link href={`/courses/${course.slug}`}>
            <Card className="group h-full cursor-pointer hover:shadow-xl hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
              <div className="h-36 bg-linear-to-br from-primary/20 via-purple-500/10 to-blue-500/10 flex items-center justify-center relative">
                <BookOpen className="h-12 w-12 text-primary/30" />
                <Badge
                  variant={course.level === "BEGINNER" ? "success" : course.level === "INTERMEDIATE" ? "warning" : "destructive"}
                  className="absolute top-3 right-3"
                >
                  {LEVELS[course.level].label}
                </Badge>
                {course.featured && (
                  <Badge className="absolute top-3 left-3 bg-yellow-500/90">⭐ In evidenza</Badge>
                )}
                {mounted && course.progress >= 100 && (
                  <div className="absolute inset-0 bg-success/10 flex items-center justify-center">
                    <CheckCircle2 className="h-10 w-10 text-success" />
                  </div>
                )}
              </div>
              <CardContent className="p-5">
                <p className="text-xs text-primary font-medium mb-1">{course.technology}</p>
                <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-1">
                  {course.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                  {course.description}
                </p>

                <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <BookOpen className="h-3 w-3" /> {course.modules} moduli
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {Math.round(course.duration / 60)}h
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-medium">{course.rating}</span>
                    <span className="text-xs text-muted-foreground">({course.enrolled})</span>
                  </div>
                  {mounted && course.progress > 0 && (
                    <div className="flex items-center gap-2">
                      <Progress value={course.progress} className="w-16 h-1.5" />
                      <span className="text-xs text-primary font-medium">{course.progress}%</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </Link>
        </motion.div>
      ))}
    </div>
  );

  const CourseList = ({ courses }: { courses: typeof coursesWithProgress }) => (
    <div className="flex flex-col gap-3">
      {courses.map((course, i) => (
        <motion.div
          key={course.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
        >
          <Link href={`/courses/${course.slug}`}>
            <Card className="group cursor-pointer hover:shadow-lg hover:border-primary/20 transition-all duration-200">
              <CardContent className="p-5 flex items-center gap-5">
                <div className="h-16 w-16 rounded-xl bg-linear-to-br from-primary/20 to-purple-500/20 flex items-center justify-center shrink-0">
                  {mounted && course.progress >= 100 ? (
                    <CheckCircle2 className="h-8 w-8 text-success" />
                  ) : mounted && course.progress > 0 ? (
                    <PlayCircle className="h-8 w-8 text-primary" />
                  ) : (
                    <BookOpen className="h-8 w-8 text-primary/50" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold group-hover:text-primary transition-colors truncate">
                      {course.title}
                    </h3>
                    <Badge
                      variant={course.level === "BEGINNER" ? "success" : course.level === "INTERMEDIATE" ? "warning" : "destructive"}
                    >
                      {LEVELS[course.level].label}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-1">{course.description}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                    <span>{course.technology}</span>
                    <span>{course.modules} moduli</span>
                    <span>{course.lessons} lezioni</span>
                    <span>{Math.round(course.duration / 60)}h</span>
                    <span className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                      {course.rating}
                    </span>
                  </div>
                </div>
                {mounted && course.progress > 0 && (
                  <div className="w-20 shrink-0 text-right">
                    <p className="text-sm font-bold text-primary">{course.progress}%</p>
                    <Progress value={course.progress} className="h-1.5 mt-1" />
                  </div>
                )}
                <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </CardContent>
            </Card>
          </Link>
        </motion.div>
      ))}
    </div>
  );

  const EmptyState = ({ message }: { message: string }) => (
    <div className="text-center py-16">
      <BookOpen className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
      <p className="text-muted-foreground">{message}</p>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold">Catalogo Corsi</h1>
        <p className="text-muted-foreground mt-1">
          {MOCK_COURSES.length} corsi professionali in {COURSE_CATEGORIES.length} categorie
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="space-y-4"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cerca corsi per nome, tecnologia o argomento..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex gap-2">
            {levels.map((level) => (
              <Button
                key={level}
                variant={selectedLevel === level ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedLevel(level)}
              >
                {level}
              </Button>
            ))}
          </div>

          <div className="flex gap-1">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="icon"
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="icon"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Category filters */}
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={selectedCategory === "tutti" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("tutti")}
          >
            Tutte le categorie
          </Button>
          {COURSE_CATEGORIES.map((cat) => (
            <Button
              key={cat.slug}
              variant={selectedCategory === cat.slug ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(cat.slug)}
              className="gap-1.5"
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
              {cat.name}
            </Button>
          ))}
        </div>
      </motion.div>

      {/* Tabs */}
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">
            Tutti ({allCourses.length})
          </TabsTrigger>
          <TabsTrigger value="enrolled">
            In corso {mounted ? `(${enrolledCourses.length})` : ""}
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completati {mounted ? `(${completedCourses.length})` : ""}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          {allCourses.length === 0 ? (
            <EmptyState message="Nessun corso trovato con i filtri selezionati." />
          ) : viewMode === "grid" ? (
            <CourseGrid courses={allCourses} />
          ) : (
            <CourseList courses={allCourses} />
          )}
        </TabsContent>

        <TabsContent value="enrolled" className="mt-6">
          {!mounted ? null : enrolledCourses.length === 0 ? (
            <EmptyState message="Non sei ancora iscritto a nessun corso. Esplora il catalogo e inizia a studiare!" />
          ) : viewMode === "grid" ? (
            <CourseGrid courses={enrolledCourses} />
          ) : (
            <CourseList courses={enrolledCourses} />
          )}
        </TabsContent>

        <TabsContent value="completed" className="mt-6">
          {!mounted ? null : completedCourses.length === 0 ? (
            <EmptyState message="Nessun corso completato ancora. Continua a studiare!" />
          ) : viewMode === "grid" ? (
            <CourseGrid courses={completedCourses} />
          ) : (
            <CourseList courses={completedCourses} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
