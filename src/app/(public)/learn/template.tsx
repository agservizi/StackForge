"use client";

import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

const learnOrder: Record<string, number> = {
  "/learn/courses": 0,
  "/learn/roadmap": 1,
  "/learn/technologies": 2,
  "/learn/exercises": 3,
  "/learn/projects": 4,
};

export default function LearnTemplate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const direction = useMemo(() => {
    if (typeof window === "undefined") return 1;

    const previousPath = sessionStorage.getItem("sf_learn_previous_path");
    const currentIndex = learnOrder[pathname] ?? 0;
    const previousIndex = previousPath ? (learnOrder[previousPath] ?? currentIndex) : currentIndex - 1;

    if (currentIndex === previousIndex) return 1;
    return currentIndex > previousIndex ? 1 : -1;
  }, [pathname]);

  useEffect(() => {
    sessionStorage.setItem("sf_learn_previous_path", pathname);
  }, [pathname]);

  return (
    <div className="relative overflow-x-hidden bg-background">
      <motion.div
        initial={{
          opacity: 0.85,
          x: direction > 0 ? 0 : -24,
          scaleY: 1,
          transformOrigin: direction > 0 ? "top" : "bottom",
        }}
        animate={{
          opacity: 0,
          x: direction > 0 ? 24 : -24,
          scaleY: 0,
          transformOrigin: direction > 0 ? "top" : "bottom",
        }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-0 z-40 overflow-hidden bg-[linear-gradient(180deg,rgba(2,6,23,0.96),rgba(2,6,23,0.78))]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(168,85,247,0.08)_1px,transparent_1px)] bg-[size:42px_42px]" />
        <motion.div
          initial={{ x: direction > 0 ? "-30%" : "110%", opacity: 0.2 }}
          animate={{ x: direction > 0 ? "130%" : "-40%", opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(90deg,transparent,rgba(34,211,238,0.22),transparent)] blur-2xl"
        />
      </motion.div>

      <motion.div
        initial={{
          opacity: 0,
          x: direction > 0 ? 24 : -24,
          y: 30,
          scale: 0.985,
          filter: "blur(14px)",
        }}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-x-hidden"
      >
        <motion.div
          initial={{ opacity: 0, scaleX: 0.85 }}
          animate={{ opacity: [0, 0.75, 0], scaleX: [0.85, 1, 1.08] }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="pointer-events-none absolute inset-x-[8%] top-0 z-10 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.2, 0] }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="pointer-events-none absolute inset-x-[18%] top-16 z-10 h-24 rounded-full bg-cyan-400/12 blur-3xl"
        />
        {children}
      </motion.div>
    </div>
  );
}
