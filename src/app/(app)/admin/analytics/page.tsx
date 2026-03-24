"use client";

import { motion } from "framer-motion";
import {
  BarChart3, TrendingUp, Users, BookOpen, Brain, Clock,
  ArrowUp, Calendar, Activity, Target,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const MONTHLY_DATA = [
  { month: "Gen", users: 120, revenue: 2400 },
  { month: "Feb", users: 185, revenue: 3700 },
  { month: "Mar", users: 310, revenue: 5800 },
  { month: "Apr", users: 420, revenue: 7200 },
  { month: "Mag", users: 580, revenue: 9100 },
  { month: "Giu", users: 690, revenue: 10800 },
  { month: "Lug", users: 847, revenue: 12450 },
];

const TOP_TECHNOLOGIES = [
  { name: "JavaScript", students: 1842, percentage: 65 },
  { name: "React", students: 1456, percentage: 51 },
  { name: "TypeScript", students: 1120, percentage: 39 },
  { name: "CSS", students: 980, percentage: 34 },
  { name: "Next.js", students: 762, percentage: 27 },
  { name: "Node.js", students: 645, percentage: 23 },
  { name: "PostgreSQL", students: 398, percentage: 14 },
  { name: "Git", students: 356, percentage: 13 },
];

const ENGAGEMENT = [
  { label: "Utenti attivi giornalieri", value: "342", change: "+8%", target: 500 },
  { label: "Tempo medio sessione", value: "38 min", change: "+12%", target: null },
  { label: "Tasso completamento corsi", value: "62%", change: "+5%", target: 75 },
  { label: "Retention 30 giorni", value: "78%", change: "+3%", target: 85 },
];

const maxUsers = Math.max(...MONTHLY_DATA.map((d) => d.users));

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold mb-1">Analisi</h1>
        <p className="text-sm text-muted-foreground">Metriche e statistiche della piattaforma</p>
      </motion.div>

      {/* Engagement metrics */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ENGAGEMENT.map((metric, i) => (
          <motion.div key={metric.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card>
              <CardContent className="p-5">
                <p className="text-xs text-muted-foreground mb-2">{metric.label}</p>
                <div className="flex items-end justify-between">
                  <p className="text-2xl font-bold">{metric.value}</p>
                  <span className="text-xs text-green-500 flex items-center gap-0.5">
                    <ArrowUp className="h-3 w-3" /> {metric.change}
                  </span>
                </div>
                {metric.target && (
                  <div className="mt-2">
                    <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
                      <span>Obiettivo: {metric.target}</span>
                    </div>
                    <Progress value={(parseInt(metric.value) / metric.target) * 100} className="h-1" />
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Mini bar chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" /> Crescita utenti
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 h-48">
              {MONTHLY_DATA.map((d) => (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-[10px] font-medium">{d.users}</span>
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-primary to-primary/60 transition-all"
                    style={{ height: `${(d.users / maxUsers) * 100}%` }}
                  />
                  <span className="text-[10px] text-muted-foreground">{d.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top technologies */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" /> Tecnologie più studiate
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {TOP_TECHNOLOGIES.map((tech) => (
              <div key={tech.name} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{tech.name}</span>
                  <span className="text-muted-foreground">{tech.students} studenti</span>
                </div>
                <Progress value={tech.percentage} className="h-1.5" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Revenue chart */}
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="text-base">Entrate mensili</CardTitle>
          <Badge variant="outline" className="text-xs">2024</Badge>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-3 h-40">
            {MONTHLY_DATA.map((d) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] font-medium">€{(d.revenue / 1000).toFixed(1)}k</span>
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-green-500 to-green-400/60 transition-all"
                  style={{ height: `${(d.revenue / 13000) * 100}%` }}
                />
                <span className="text-[10px] text-muted-foreground">{d.month}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
