"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, BookOpen, Rocket, Terminal, Trash2, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MOCK_COURSES, MOCK_PROJECTS, LEVELS } from "@/lib/constants";

type FavoriteType = "course" | "project" | "exercise";

const MOCK_FAVORITES = [
  ...MOCK_COURSES.slice(0, 3).map((c) => ({
    id: `fav-course-${c.id}`,
    type: "course" as FavoriteType,
    title: c.title,
    description: c.excerpt,
    tech: c.technology,
    level: c.level,
    slug: `/courses/${c.slug}`,
    addedAt: "3 giorni fa",
  })),
  ...MOCK_PROJECTS.slice(0, 2).map((p) => ({
    id: `fav-project-${p.id}`,
    type: "project" as FavoriteType,
    title: p.title,
    description: p.description,
    tech: p.stack[0],
    level: p.difficulty,
    slug: `/projects/${p.slug}`,
    addedAt: "1 settimana fa",
  })),
];

const TYPE_ICONS = {
  course: BookOpen,
  project: Rocket,
  exercise: Terminal,
};

const TYPE_LABELS = {
  course: "Corso",
  project: "Progetto",
  exercise: "Esercizio",
};

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState(MOCK_FAVORITES);
  const [filter, setFilter] = useState<FavoriteType | "all">("all");

  const filtered = filter === "all" ? favorites : favorites.filter((f) => f.type === filter);

  const removeFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="flex-1 p-4 md:p-6 space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold">Preferiti</h1>
        <p className="text-muted-foreground mt-1">
          I contenuti che hai salvato per dopo
        </p>
      </motion.div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {(["all", "course", "project", "exercise"] as const).map((t) => (
          <Button
            key={t}
            variant={filter === t ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(t)}
            className="rounded-full"
          >
            {t === "all" ? (
              <>
                <Heart className="h-3.5 w-3.5 mr-1" />
                Tutti ({favorites.length})
              </>
            ) : (
              <>
                {(() => { const Icon = TYPE_ICONS[t]; return <Icon className="h-3.5 w-3.5 mr-1" />; })()}
                {TYPE_LABELS[t]} ({favorites.filter((f) => f.type === t).length})
              </>
            )}
          </Button>
        ))}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <Heart className="h-10 w-10 text-primary" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Nessun preferito</h3>
          <p className="text-muted-foreground">
            Aggiungi contenuti ai preferiti per ritrovarli facilmente.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {filtered.map((fav, i) => {
              const Icon = TYPE_ICONS[fav.type];
              const levelInfo = LEVELS[fav.level as keyof typeof LEVELS];
              return (
                <motion.div
                  key={fav.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Card className="hover:border-primary/30 transition-colors">
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold truncate">{fav.title}</h3>
                          <Badge variant="outline" className="shrink-0 text-xs">
                            {TYPE_LABELS[fav.type]}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {fav.description}
                        </p>
                        <div className="flex items-center gap-3 mt-1.5">
                          <Badge variant="secondary" className="text-xs">{fav.tech}</Badge>
                          {levelInfo && (
                            <span className={`text-xs font-medium ${levelInfo.color}`}>
                              {levelInfo.label}
                            </span>
                          )}
                          <span className="text-xs text-muted-foreground">{fav.addedAt}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <Button size="icon" variant="ghost" asChild>
                          <a href={fav.slug}>
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => removeFavorite(fav.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
