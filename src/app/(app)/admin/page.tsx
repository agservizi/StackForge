"use client";

import { motion } from "framer-motion";
import {
  Users, BookOpen, Brain, TrendingUp, DollarSign, Eye,
  ArrowUp, ArrowDown, Clock, Activity, UserPlus, Award,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const ADMIN_STATS = [
  { label: "Utenti totali", value: "2,847", change: "+12%", trend: "up", icon: Users, color: "text-blue-500" },
  { label: "Corsi attivi", value: "24", change: "+3", trend: "up", icon: BookOpen, color: "text-green-500" },
  { label: "Quiz completati", value: "8,421", change: "+18%", trend: "up", icon: Brain, color: "text-purple-500" },
  { label: "Entrate mensili", value: "€12,450", change: "+8%", trend: "up", icon: DollarSign, color: "text-yellow-500" },
];

const RECENT_USERS = [
  { name: "Anna Bianchi", email: "anna@example.com", joined: "2 ore fa", plan: "Pro" },
  { name: "Luigi Verdi", email: "luigi@example.com", joined: "5 ore fa", plan: "Free" },
  { name: "Sara Neri", email: "sara@example.com", joined: "1 giorno fa", plan: "Pro" },
  { name: "Giovanni Russo", email: "gio@example.com", joined: "1 giorno fa", plan: "Free" },
  { name: "Elena Costa", email: "elena@example.com", joined: "2 giorni fa", plan: "Pro" },
];

const POPULAR_COURSES = [
  { title: "JavaScript Completo", enrolled: 842, completion: 68, rating: 4.8 },
  { title: "React da Zero a Pro", enrolled: 654, completion: 55, rating: 4.9 },
  { title: "TypeScript Essentials", enrolled: 521, completion: 72, rating: 4.7 },
  { title: "Next.js Full Stack", enrolled: 398, completion: 45, rating: 4.8 },
  { title: "CSS Moderno", enrolled: 312, completion: 78, rating: 4.6 },
];

const RECENT_ACTIVITY = [
  { action: "Nuovo utente registrato", detail: "Anna Bianchi", time: "2 ore fa", icon: UserPlus },
  { action: "Corso pubblicato", detail: "Docker per Developers", time: "6 ore fa", icon: BookOpen },
  { action: "Badge assegnato", detail: "Code Ninja → 15 utenti", time: "1 giorno fa", icon: Award },
  { action: "Picco di accessi", detail: "245 utenti simultanei", time: "1 giorno fa", icon: Activity },
  { action: "Nuovo quiz creato", detail: "TypeScript Mastery", time: "2 giorni fa", icon: Brain },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold mb-1">Dashboard Admin</h1>
        <p className="text-muted-foreground">Panoramica della piattaforma e statistiche chiave</p>
      </motion.div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ADMIN_STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  <div className="flex items-center gap-1 text-xs">
                    {stat.trend === "up" ? (
                      <ArrowUp className="h-3 w-3 text-green-500" />
                    ) : (
                      <ArrowDown className="h-3 w-3 text-red-500" />
                    )}
                    <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Popular courses */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Corsi più popolari</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {POPULAR_COURSES.map((course, i) => (
                <div key={course.title} className="flex items-center gap-4">
                  <span className="text-lg font-bold text-muted-foreground w-6 text-right">
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{course.title}</p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                      <span>{course.enrolled} iscritti</span>
                      <span>⭐ {course.rating}</span>
                    </div>
                  </div>
                  <div className="text-right w-24">
                    <p className="text-xs text-muted-foreground mb-1">{course.completion}% completamento</p>
                    <Progress value={course.completion} className="h-1.5" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Attività recente</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {RECENT_ACTIVITY.map((activity, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <activity.icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-medium">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.detail} · {activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* New users */}
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="text-base">Nuovi utenti</CardTitle>
          <Badge variant="outline" className="text-xs">Ultimi 7 giorni</Badge>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="pb-3 font-medium text-muted-foreground">Utente</th>
                  <th className="pb-3 font-medium text-muted-foreground">Email</th>
                  <th className="pb-3 font-medium text-muted-foreground">Piano</th>
                  <th className="pb-3 font-medium text-muted-foreground text-right">Registrazione</th>
                </tr>
              </thead>
              <tbody>
                {RECENT_USERS.map((user) => (
                  <tr key={user.email} className="border-b border-border/50 last:border-0">
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                          {user.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <span className="font-medium">{user.name}</span>
                      </div>
                    </td>
                    <td className="py-3 text-muted-foreground">{user.email}</td>
                    <td className="py-3">
                      <Badge variant={user.plan === "Pro" ? "info" : "outline"} className="text-xs">
                        {user.plan}
                      </Badge>
                    </td>
                    <td className="py-3 text-muted-foreground text-right">{user.joined}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
