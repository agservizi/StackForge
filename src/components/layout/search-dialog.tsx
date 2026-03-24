"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, BookOpen, Terminal, Rocket, ArrowRight } from "lucide-react";
import { useUIStore } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { MOCK_COURSES, TECHNOLOGIES, MOCK_PROJECTS } from "@/lib/constants";

export function SearchDialog() {
  const { searchOpen, setSearchOpen } = useUIStore();
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen(!searchOpen);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
      }
    },
    [searchOpen, setSearchOpen]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const filteredCourses = MOCK_COURSES.filter(
    (c) => c.title.toLowerCase().includes(query.toLowerCase()) || c.technology.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const filteredTechs = TECHNOLOGIES.filter(
    (t) => t.name.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const filteredProjects = MOCK_PROJECTS.filter(
    (p) => p.title.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const navigate = (href: string) => {
    setSearchOpen(false);
    setQuery("");
    router.push(href);
  };

  if (!searchOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm"
        onClick={() => setSearchOpen(false)}
      >
        <div className="flex items-start justify-center pt-[15vh]">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15 }}
            className="w-full max-w-lg bg-card border rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b px-4 py-3">
              <Search className="h-5 w-5 text-muted-foreground shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cerca corsi, tecnologie, progetti..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              <kbd className="hidden sm:inline-flex h-5 items-center gap-1 rounded border bg-muted px-1.5 text-[10px] font-medium text-muted-foreground">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto p-2">
              {query.length === 0 ? (
                <div className="px-3 py-8 text-center text-sm text-muted-foreground">
                  <p>Inizia a digitare per cercare...</p>
                  <p className="text-xs mt-2">
                    Premi <kbd className="rounded border bg-muted px-1.5 py-0.5 text-[10px]">⌘K</kbd> per aprire/chiudere
                  </p>
                </div>
              ) : (
                <>
                  {filteredCourses.length > 0 && (
                    <div className="mb-2">
                      <p className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Corsi</p>
                      {filteredCourses.map((course) => (
                        <button
                          key={course.id}
                          onClick={() => navigate(`/courses/${course.slug}`)}
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-accent text-left transition-colors"
                        >
                          <BookOpen className="h-4 w-4 text-primary shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium truncate">{course.title}</p>
                            <p className="text-xs text-muted-foreground">{course.technology} · {course.lessons} lezioni</p>
                          </div>
                          <ArrowRight className="h-3 w-3 text-muted-foreground" />
                        </button>
                      ))}
                    </div>
                  )}

                  {filteredTechs.length > 0 && (
                    <div className="mb-2">
                      <p className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tecnologie</p>
                      {filteredTechs.map((tech) => (
                        <button
                          key={tech.slug}
                          onClick={() => navigate(`/technologies/${tech.slug}`)}
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-accent text-left transition-colors"
                        >
                          <div className="h-4 w-4 rounded" style={{ background: tech.color }} />
                          <div className="flex-1">
                            <p className="font-medium">{tech.name}</p>
                            <p className="text-xs text-muted-foreground">{tech.description}</p>
                          </div>
                          <ArrowRight className="h-3 w-3 text-muted-foreground" />
                        </button>
                      ))}
                    </div>
                  )}

                  {filteredProjects.length > 0 && (
                    <div className="mb-2">
                      <p className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Progetti</p>
                      {filteredProjects.map((project) => (
                        <button
                          key={project.id}
                          onClick={() => navigate(`/projects/${project.slug}`)}
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-accent text-left transition-colors"
                        >
                          <Rocket className="h-4 w-4 text-primary shrink-0" />
                          <div className="flex-1">
                            <p className="font-medium">{project.title}</p>
                            <p className="text-xs text-muted-foreground">{project.stack.join(", ")}</p>
                          </div>
                          <ArrowRight className="h-3 w-3 text-muted-foreground" />
                        </button>
                      ))}
                    </div>
                  )}

                  {filteredCourses.length === 0 && filteredTechs.length === 0 && filteredProjects.length === 0 && (
                    <div className="px-3 py-8 text-center text-sm text-muted-foreground">
                      Nessun risultato per &quot;{query}&quot;
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
