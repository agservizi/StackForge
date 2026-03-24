"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2, Circle, Lock, ChevronRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/hooks/use-toast";
import {
  mergeRoadmapStatuses,
  roadmapSections,
  ROADMAP_STORAGE_KEY,
  type NodeStatus,
} from "@/lib/roadmap";

const statusConfig = {
  completed: { color: "bg-success", text: "Completato", icon: CheckCircle2 },
  "in-progress": { color: "bg-primary", text: "In corso", icon: Circle },
  available: { color: "bg-warning", text: "Disponibile", icon: Circle },
  locked: { color: "bg-muted", text: "Bloccato", icon: Lock },
};

export default function RoadmapPage() {
  const [sections, setSections] = useState(roadmapSections);

  useEffect(() => {
    let frameId = 0;

    try {
      const stored = localStorage.getItem(ROADMAP_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Record<string, NodeStatus>;
        frameId = window.requestAnimationFrame(() => {
          setSections(mergeRoadmapStatuses(parsed));
        });
      }
    } catch {
      // ignore invalid local data
    }

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  // Auto-unlock the next locked node whenever its predecessor is completed
  const autoUnlock = (sects: typeof roadmapSections): typeof roadmapSections => {
    const flat = sects.flatMap((s) => s.nodes);
    const toUnlock = new Set<string>();
    for (let i = 1; i < flat.length; i++) {
      if (flat[i].status === "locked" && flat[i - 1].status === "completed") {
        toUnlock.add(flat[i].id);
      }
    }
    if (toUnlock.size === 0) return sects;
    return sects.map((section) => ({
      ...section,
      nodes: section.nodes.map((node) =>
        toUnlock.has(node.id) ? { ...node, status: "available" as NodeStatus } : node
      ),
    }));
  };

  const persist = (nextSections: typeof roadmapSections) => {
    const unlocked = autoUnlock(nextSections);
    const statusMap = Object.fromEntries(unlocked.flatMap((section) => section.nodes.map((node) => [node.id, node.status])));
    localStorage.setItem(ROADMAP_STORAGE_KEY, JSON.stringify(statusMap));
    setSections(unlocked);
  };

  const totalNodes = sections.reduce((a, s) => a + s.nodes.length, 0);
  const completedNodes = sections.reduce(
    (a, s) => a + s.nodes.filter((n) => n.status === "completed").length, 0
  );
  const progressPercent = Math.round((completedNodes / totalNodes) * 100);

  const toggleNode = (nodeId: string) => {
    let updatedTitle = "Roadmap aggiornata";
    const nextSections = sections.map((section) => ({
      ...section,
      nodes: section.nodes.map((node) => {
        if (node.id !== nodeId || node.status === "locked") {
          return node;
        }
        const nextStatus: NodeStatus = node.status === "available"
          ? "in-progress"
          : node.status === "in-progress"
          ? "completed"
          : "available";
        updatedTitle = nextStatus === "completed" ? `${node.title} completato` : `${node.title} aggiornato`;
        return { ...node, status: nextStatus };
      }),
    }));
    persist(nextSections);
    toast({ title: updatedTitle, description: "Il progresso della roadmap e stato salvato nel browser." });
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold">Roadmap Full Stack Developer</h1>
        <p className="text-muted-foreground mt-1">
          Il tuo percorso guidato per diventare un Full Stack Web Developer professionista
        </p>

        {/* Overall progress */}
        <Card className="mt-6">
          <CardContent className="p-5 flex items-center gap-6">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Progresso complessivo</span>
                <span className="text-sm font-bold text-primary">{progressPercent}%</span>
              </div>
              <Progress value={progressPercent} className="h-3" />
            </div>
            <div className="text-center shrink-0">
              <p className="text-2xl font-bold">{completedNodes}/{totalNodes}</p>
              <p className="text-xs text-muted-foreground">Sezioni</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Roadmap sections */}
      <div className="space-y-12">
        {sections.map((section, si) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: si * 0.1 }}
          >
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="h-7 w-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">
                {si + 1}
              </span>
              {section.title}
            </h2>

            <div className="relative">
              {/* Connecting line */}
              <div className="absolute left-7 top-0 bottom-0 w-0.5 bg-border" />

              <div className="space-y-4">
                {section.nodes.map((node) => {
                  const Icon = node.icon;
                  const isInteractive = node.status !== "locked";

                  return (
                    <div
                      key={node.id}
                      className={`relative flex items-start gap-4 ${!isInteractive ? "opacity-50" : ""}`}
                    >
                      {/* Status dot */}
                      <div
                        className={`relative z-10 h-14 w-14 rounded-xl flex items-center justify-center shrink-0 border-2 ${
                          node.status === "completed"
                            ? "border-success bg-success/10"
                            : node.status === "in-progress"
                            ? "border-primary bg-primary/10"
                            : node.status === "available"
                            ? "border-warning bg-warning/10"
                            : "border-muted bg-muted"
                        }`}
                      >
                        <Icon className={`h-6 w-6 ${
                          node.status === "completed" ? "text-success" :
                          node.status === "in-progress" ? "text-primary" :
                          node.status === "available" ? "text-warning" :
                          "text-muted-foreground"
                        }`} />
                      </div>

                      {/* Content */}
                      <Card className={`flex-1 ${isInteractive ? "cursor-pointer hover:shadow-lg hover:border-primary/20 transition-all" : ""}`}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-semibold">{node.title}</h3>
                                <Badge
                                  variant={
                                    node.status === "completed" ? "success" :
                                    node.status === "in-progress" ? "default" :
                                    node.status === "available" ? "warning" :
                                    "secondary"
                                  }
                                  className="text-xs"
                                >
                                  {statusConfig[node.status].text}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">{node.description}</p>
                              <div className="flex flex-wrap gap-1.5">
                                {node.technologies.map((tech) => (
                                  <Badge key={tech} variant="outline" className="text-xs py-0">
                                    {tech}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div className="text-right shrink-0 space-y-2">
                              <p className="text-xs text-muted-foreground">{node.estimatedHours}h</p>
                              {isInteractive ? (
                                <Button size="sm" variant="outline" onClick={() => toggleNode(node.id)}>
                                  {node.status === "completed" ? "Riapri" : node.status === "in-progress" ? "Completa" : "Inizia"}
                                </Button>
                              ) : (
                                <ChevronRight className="h-4 w-4 text-muted-foreground mt-1" />
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
