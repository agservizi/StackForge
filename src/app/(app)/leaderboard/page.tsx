"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Medal, Flame, Star, Crown, TrendingUp, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useSession } from "next-auth/react";

const MOCK_LEADERBOARD = [
  { rank: 1, name: "Marco R.", xp: 12450, level: 28, streak: 45, courses: 8, badges: 24, avatar: "MR" },
  { rank: 2, name: "Sara L.", xp: 11200, level: 26, streak: 38, courses: 7, badges: 21, avatar: "SL" },
  { rank: 3, name: "Andrea P.", xp: 10800, level: 25, streak: 32, courses: 7, badges: 19, avatar: "AP" },
  { rank: 4, name: "Giulia M.", xp: 9600, level: 23, streak: 28, courses: 6, badges: 17, avatar: "GM" },
  { rank: 5, name: "Luca B.", xp: 8900, level: 21, streak: 22, courses: 5, badges: 15, avatar: "LB" },
  { rank: 6, name: "Chiara F.", xp: 8200, level: 20, streak: 19, courses: 5, badges: 14, avatar: "CF" },
  { rank: 7, name: "Davide N.", xp: 7500, level: 18, streak: 15, courses: 4, badges: 12, avatar: "DN" },
  { rank: 8, name: "Elena T.", xp: 7100, level: 17, streak: 12, courses: 4, badges: 11, avatar: "ET" },
  { rank: 9, name: "Matteo G.", xp: 6600, level: 16, streak: 10, courses: 3, badges: 9, avatar: "MG" },
  { rank: 10, name: "Valentina S.", xp: 6200, level: 15, streak: 8, courses: 3, badges: 8, avatar: "VS" },
];

const RANK_COLORS: Record<number, string> = {
  1: "text-yellow-500",
  2: "text-gray-400",
  3: "text-amber-600",
};

const RANK_ICONS: Record<number, typeof Trophy> = {
  1: Crown,
  2: Medal,
  3: Medal,
};

function RankBadge({ rank }: { rank: number }) {
  if (rank <= 3) {
    const Icon = RANK_ICONS[rank];
    return (
      <div className={`w-8 h-8 flex items-center justify-center ${RANK_COLORS[rank]}`}>
        <Icon className="h-5 w-5" />
      </div>
    );
  }
  return (
    <div className="w-8 h-8 flex items-center justify-center text-sm font-bold text-muted-foreground">
      {rank}
    </div>
  );
}

export default function LeaderboardPage() {
  const { data: session } = useSession();
  const [currentUser, setCurrentUser] = useState({ name: "Tu", xp: 1800, level: 8, streak: 0, courses: 0, badges: 2, avatar: "TU" });
  const [serverLeaderboard, setServerLeaderboard] = useState<Array<{ rank: number; name: string; xp: number; level: number; streak: number; courses: number; badges: number; avatar: string }>>([]);

  useEffect(() => {
    const lessonProgress = JSON.parse(localStorage.getItem("sf_lesson_completed") || "{}");
    const projectProgress = JSON.parse(localStorage.getItem("sf_project_progress") || "{}");
    const exerciseProgress = JSON.parse(localStorage.getItem("sf_exercise_progress") || "{}");

    const completedLessons = Object.values(lessonProgress).filter(Boolean).length;
    const completedProjects = Object.values(projectProgress).filter((value) => {
      const progress = value as number[];
      return Array.isArray(progress) && progress.length > 0;
    }).length;
    const completedExercises = Object.values(exerciseProgress).filter((value) => {
      const item = value as { completed?: boolean };
      return Boolean(item?.completed);
    }).length;

    const xp = completedLessons * 45 + completedProjects * 180 + completedExercises * 60;
    const level = Math.max(1, Math.floor(xp / 420));
    const streak = Math.min(30, Math.max(1, completedLessons));
    const badges = Math.min(18, Math.floor((completedLessons + completedProjects + completedExercises) / 3));
    const courses = Math.max(1, Math.floor(completedLessons / 6));
    const name = session?.user?.name || "Tu";
    const avatar = name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();

    setCurrentUser({ name, xp, level, streak, courses, badges, avatar });
  }, [session?.user?.name]);

  useEffect(() => {
    const loadServerLeaderboard = async () => {
      try {
        const response = await fetch("/api/leaderboard");
        if (!response.ok) return;
        const data = await response.json();
        if (Array.isArray(data.leaderboard) && data.leaderboard.length > 0) {
          setServerLeaderboard(data.leaderboard);
          if (data.currentUser) {
            setCurrentUser({
              name: data.currentUser.name,
              xp: data.currentUser.xp,
              level: data.currentUser.level,
              streak: data.currentUser.streak,
              courses: data.currentUser.courses,
              badges: data.currentUser.badges,
              avatar: data.currentUser.avatar,
            });
          }
        }
      } catch {
        // use local fallback
      }
    };

    void loadServerLeaderboard();
  }, []);

  const rankedUsers = (serverLeaderboard.length > 0 ? serverLeaderboard : [...MOCK_LEADERBOARD, currentUser]
    .sort((a, b) => b.xp - a.xp)
    .map((user, index) => ({ ...user, rank: index + 1 })));
  const derivedCurrentUser = rankedUsers.find((user) => user.name === currentUser.name && user.avatar === currentUser.avatar) || rankedUsers[rankedUsers.length - 1];

  const maxXp = rankedUsers[0]?.xp || 1;
  const podium = rankedUsers.slice(0, 3);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold">Classifica</h1>
        <p className="text-muted-foreground mt-1">
          I migliori studenti della community StackForge
        </p>
      </motion.div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                <Trophy className="h-6 w-6 text-yellow-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">La tua posizione</p>
                <p className="text-2xl font-bold">#{derivedCurrentUser.rank}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">I tuoi XP</p>
                <p className="text-2xl font-bold">{currentUser.xp.toLocaleString()}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center">
                <Flame className="h-6 w-6 text-orange-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Streak attuale</p>
                <p className="text-2xl font-bold">{currentUser.streak} giorni</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Top 3 podium */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-yellow-500" />
              Top 3
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-center gap-4 pb-4">
              {[podium[1], podium[0], podium[2]].filter(Boolean).map((user, i) => {
                const heights = ["h-24", "h-32", "h-20"];
                const sizes = ["w-14 h-14", "w-18 h-18", "w-14 h-14"];
                return (
                  <div key={user.rank} className="flex flex-col items-center gap-2">
                    <Avatar className={sizes[i]}>
                      <AvatarFallback className={`text-sm font-bold ${i === 1 ? "bg-yellow-500/20 text-yellow-600" : "bg-muted"}`}>
                        {user.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <p className="text-sm font-semibold text-center">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.xp.toLocaleString()} XP</p>
                    <div className={`w-20 ${heights[i]} rounded-t-xl ${i === 1 ? "bg-yellow-500/20" : i === 0 ? "bg-gray-300/20" : "bg-amber-600/20"} flex items-center justify-center`}>
                      <span className={`text-2xl font-black ${RANK_COLORS[user.rank]}`}>
                        #{user.rank}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Full leaderboard */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Classifica completa
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {rankedUsers.map((user, i) => (
              <motion.div
                key={user.rank}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + 0.05 * i }}
                className={`flex items-center gap-4 p-3 rounded-xl transition-colors hover:bg-muted/50 ${user.rank <= 3 ? "bg-muted/30" : ""} ${user.name === derivedCurrentUser.name && user.avatar === derivedCurrentUser.avatar ? "ring-1 ring-primary/30 bg-primary/5" : ""}`}
              >
                <RankBadge rank={user.rank} />
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="text-xs font-bold">{user.avatar}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold truncate">{user.name}</p>
                    <Badge variant="secondary" className="text-xs">Lv. {user.level}</Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <Progress value={(user.xp / maxXp) * 100} className="h-1.5 flex-1 max-w-48" />
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {user.xp.toLocaleString()} XP
                    </span>
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Flame className="h-3.5 w-3.5 text-orange-500" />
                    {user.streak}
                  </span>
                  <span className="flex items-center gap-1">
                    <TrendingUp className="h-3.5 w-3.5 text-primary" />
                    {user.courses} corsi
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-yellow-500" />
                    {user.badges}
                  </span>
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
