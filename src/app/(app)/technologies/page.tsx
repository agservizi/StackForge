"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { TECHNOLOGIES, TECH_TYPES } from "@/lib/constants";
import { TECH_LOGO_MAP } from "@/lib/tech-logos";
import { EXERCISES } from "@/lib/exercises-data";

const EX_STORAGE_KEY = "sf_exercise_progress";

function loadExProgress(): Record<string, { completed?: boolean }> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(EX_STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

export default function TechnologiesPage() {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("Tutti");
  const [exProgress, setExProgress] = useState<Record<string, { completed?: boolean }>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setExProgress(loadExProgress());
    setMounted(true);

    const onStorage = (e: StorageEvent) => {
      if (e.key === EX_STORAGE_KEY) setExProgress(loadExProgress());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Precompute completed exercise counts per technology name
  const completedPerTech = useMemo(() => {
    const map: Record<string, number> = {};
    for (const ex of EXERCISES) {
      if (exProgress[ex.id]?.completed) {
        map[ex.technology] = (map[ex.technology] ?? 0) + 1;
      }
    }
    return map;
  }, [exProgress]);

  const types = ["Tutti", ...Object.values(TECH_TYPES).map((t) => t.label)];

  const filtered = TECHNOLOGIES.filter((tech) => {
    const matchSearch = tech.name.toLowerCase().includes(search.toLowerCase());
    const matchType = selectedType === "Tutti" || TECH_TYPES[tech.type]?.label === selectedType;
    return matchSearch && matchType;
  });

  const grouped = filtered.reduce((acc, tech) => {
    const type = TECH_TYPES[tech.type]?.label || "Altro";
    if (!acc[type]) acc[type] = [];
    acc[type].push(tech);
    return acc;
  }, {} as Record<string, typeof TECHNOLOGIES[number][]>);

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl sm:text-3xl font-bold">Tecnologie</h1>
        <p className="text-muted-foreground mt-1">
          Esplora l&apos;ecosistema completo delle tecnologie web moderne
        </p>
      </motion.div>

      {/* Search and filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cerca tecnologie..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {types.map((type) => (
            <Button
              key={type}
              variant={selectedType === type ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType(type)}
            >
              {type}
            </Button>
          ))}
        </div>
      </div>

      {/* Tech grid grouped by type */}
      {Object.entries(grouped).map(([type, techs]) => (
        <motion.div
          key={type}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-lg font-semibold mb-4">{type}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {techs.map((tech, i) => {
              const completedCount = completedPerTech[tech.name] ?? 0;
              const totalForTech = EXERCISES.filter((ex) => ex.technology === tech.name).length;

              return (
                <motion.div
                  key={tech.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <Link href={`/technologies/${tech.slug}`}>
                    <Card className="group cursor-pointer hover:shadow-lg hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 relative">
                      <CardContent className="p-5 text-center">
                        {/* Exercise progress badge */}
                        {mounted && completedCount > 0 && (
                          <div className="absolute top-2 right-2">
                            <Badge variant="success" className="text-[10px] px-1.5 py-0 h-4">
                              {completedCount}/{totalForTech}
                            </Badge>
                          </div>
                        )}

                        <div className="h-14 w-14 flex items-center justify-center mx-auto mb-3 transition-transform group-hover:scale-110">
                          {TECH_LOGO_MAP[tech.slug] ? (
                            <img
                              src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${TECH_LOGO_MAP[tech.slug]}.svg`}
                              alt={tech.name}
                              width={56}
                              height={56}
                              className="h-14 w-14 object-contain"
                            />
                          ) : (
                            <div
                              className="h-14 w-14 rounded-xl flex items-center justify-center text-white font-bold text-xl"
                              style={{ background: tech.color }}
                            >
                              {tech.name[0]}
                            </div>
                          )}
                        </div>
                        <h3 className="font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                          {tech.name}
                        </h3>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {tech.description}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
