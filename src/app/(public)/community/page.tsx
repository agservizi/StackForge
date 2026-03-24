import { Users, MessageSquare, Github, Twitter, Youtube, ArrowRight, Heart, Trophy } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Community – StackForge" };

const channels = [
  {
    icon: MessageSquare,
    color: "text-indigo-500",
    bg: "bg-indigo-500/10",
    title: "Discord",
    desc: "Il luogo principale per discutere, chiedere aiuto e condividere progetti con la community StackForge.",
    cta: "Entra nel server",
    href: "#",
    stat: "2.400+ membri",
  },
  {
    icon: Github,
    color: "text-slate-400",
    bg: "bg-slate-500/10",
    title: "GitHub",
    desc: "Contribuisci ai progetti open source della community, segnala bug e proponi miglioramenti.",
    cta: "Vai su GitHub",
    href: "#",
    stat: "150+ repository",
  },
  {
    icon: Twitter,
    color: "text-sky-500",
    bg: "bg-sky-500/10",
    title: "X (Twitter)",
    desc: "Seguici per aggiornamenti, consigli quotidiani e per connetterti con altri developer.",
    cta: "Seguici",
    href: "#",
    stat: "8.000+ follower",
  },
  {
    icon: Youtube,
    color: "text-red-500",
    bg: "bg-red-500/10",
    title: "YouTube",
    desc: "Video tutorial, live coding, recensioni di tool e contenuti esclusivi per la community.",
    cta: "Iscriviti al canale",
    href: "#",
    stat: "500+ video",
  },
];

const values = [
  {
    icon: Heart,
    title: "Rispetto e Inclusività",
    desc: "Ogni membro merita rispetto. Creiamo un ambiente sicuro e accogliente per developer di ogni livello.",
  },
  {
    icon: Users,
    title: "Aiuto reciproco",
    desc: "Ci aiutiamo a vicenda. Se conosci la risposta, condividila. Se non la sai, chiedi senza timore.",
  },
  {
    icon: Trophy,
    title: "Crescita continua",
    desc: "Ogni domanda è un'opportunità di imparare. Celebriamo i progressi di tutti, grandi e piccoli.",
  },
];

const discussions = [
  { title: "Come gestire lo state in app React complesse?", replies: 24, category: "React" },
  { title: "Prisma vs Drizzle: quale ORM scegliere nel 2026?", replies: 18, category: "Database" },
  { title: "Risorse gratuite per imparare il sistema operativo Linux", replies: 31, category: "DevOps" },
  { title: "Portfolio review: consigli e feedback benvenuti!", replies: 45, category: "Career" },
  { title: "TypeScript strict mode: vale la pena abilitarlo?", replies: 12, category: "TypeScript" },
];

const categoryColors: Record<string, string> = {
  React: "bg-cyan-500/10 text-cyan-500",
  Database: "bg-green-500/10 text-green-500",
  DevOps: "bg-orange-500/10 text-orange-500",
  Career: "bg-purple-500/10 text-purple-500",
  TypeScript: "bg-blue-500/10 text-blue-500",
};

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <Users className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Community</h1>
          <p className="text-muted-foreground">Unisciti a migliaia di developer che imparano e crescono insieme</p>
        </div>
      </div>

      <p className="text-muted-foreground mt-2 mb-12 max-w-2xl">
        La community StackForge è il cuore della piattaforma. Connettiti con altri developer, condividi i tuoi progetti, chiedi aiuto e contribuisci alla crescita di tutti.
      </p>

      {/* Channels */}
      <div className="grid sm:grid-cols-2 gap-6 mb-16">
        {channels.map((ch) => (
          <Card key={ch.title} className="hover:border-primary/50 transition-colors">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${ch.bg} flex items-center justify-center`}>
                    <ch.icon className={`h-5 w-5 ${ch.color}`} />
                  </div>
                  <div>
                    <h2 className="font-semibold">{ch.title}</h2>
                    <p className="text-xs text-muted-foreground">{ch.stat}</p>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">{ch.desc}</p>
              <a href={ch.href} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="gap-2 w-full">
                  {ch.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </a>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Values */}
      <div className="mb-16">
        <h2 className="text-xl font-semibold mb-6">I nostri valori</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {values.map((v) => (
            <div key={v.title} className="p-5 rounded-xl border bg-card/50">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                <v.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold mb-1.5">{v.title}</h3>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Discussions preview */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Discussioni popolari</h2>
          <a href="#" className="text-sm text-primary hover:underline flex items-center gap-1">
            Vedi tutte <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="space-y-3">
          {discussions.map((d) => (
            <Card key={d.title} className="hover:border-primary/50 transition-colors cursor-pointer group">
              <CardContent className="flex items-center justify-between py-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${categoryColors[d.category]}`}>
                    {d.category}
                  </span>
                  <p className="text-sm font-medium group-hover:text-primary transition-colors truncate">{d.title}</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0 ml-4">
                  <MessageSquare className="h-3.5 w-3.5" />
                  {d.replies}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
