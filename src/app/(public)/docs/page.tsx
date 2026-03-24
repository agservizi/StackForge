import { FileText, BookOpen, Code2, Rocket, Settings, ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata = { title: "Documentazione – StackForge" };

const sections = [
  {
    icon: Rocket,
    title: "Per Iniziare",
    color: "text-green-500",
    bg: "bg-green-500/10",
    badge: "Consigliato",
    badgeVariant: "default" as const,
    items: [
      { title: "Introduzione a StackForge", href: "/docs/intro" },
      { title: "Creare il tuo account", href: "/docs/account" },
      { title: "Il tuo primo corso", href: "/docs/first-course" },
      { title: "Panoramica della piattaforma", href: "/docs/overview" },
    ],
  },
  {
    icon: BookOpen,
    title: "Corsi e Apprendimento",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    badge: null,
    badgeVariant: "secondary" as const,
    items: [
      { title: "Come funzionano i corsi", href: "/docs/courses" },
      { title: "Roadmap di apprendimento", href: "/docs/roadmap" },
      { title: "Certificati e badge", href: "/docs/certificates" },
      { title: "Tener traccia dei progressi", href: "/docs/progress" },
    ],
  },
  {
    icon: Code2,
    title: "Esercizi e Progetti",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    badge: null,
    badgeVariant: "secondary" as const,
    items: [
      { title: "Come funzionano gli esercizi", href: "/docs/exercises" },
      { title: "Ambienti di codice", href: "/docs/code-env" },
      { title: "Progetti pratici", href: "/docs/projects" },
      { title: "Inviare soluzioni", href: "/docs/submit" },
    ],
  },
  {
    icon: Settings,
    title: "Account e Impostazioni",
    color: "text-orange-500",
    bg: "bg-orange-500/10",
    badge: null,
    badgeVariant: "secondary" as const,
    items: [
      { title: "Gestire il profilo", href: "/docs/profile" },
      { title: "Notifiche e preferenze", href: "/docs/preferences" },
      { title: "Sicurezza dell'account", href: "/docs/security" },
      { title: "Eliminare l'account", href: "/docs/delete-account" },
    ],
  },
];

const quickLinks = [
  { title: "FAQ", href: "/faq", desc: "Domande frequenti" },
  { title: "Community", href: "/community", desc: "Chiedi aiuto alla community" },
  { title: "Blog", href: "/blog", desc: "Articoli e guide" },
];

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <FileText className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Documentazione</h1>
          <p className="text-muted-foreground">Tutto quello che devi sapere per usare StackForge al meglio</p>
        </div>
      </div>

      {/* Search hint */}
      <div className="flex items-center gap-2 mt-6 mb-12 p-4 rounded-xl border bg-muted/40 text-sm text-muted-foreground">
        <Search className="h-4 w-4 shrink-0" />
        <span>Usa la ricerca nella navbar per trovare rapidamente qualsiasi argomento nella documentazione.</span>
      </div>

      {/* Sections */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {sections.map((section) => (
          <Card key={section.title}>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-lg ${section.bg} flex items-center justify-center`}>
                  <section.icon className={`h-5 w-5 ${section.color}`} />
                </div>
                <div className="flex items-center gap-2">
                  <h2 className="font-semibold">{section.title}</h2>
                  {section.badge && <Badge>{section.badge}</Badge>}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between py-1.5 text-sm text-muted-foreground hover:text-primary transition-colors group"
                    >
                      <span>{item.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick links */}
      <div className="border-t pt-8">
        <h2 className="text-sm font-medium text-muted-foreground mb-4">Altre risorse</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {quickLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <div className="p-4 rounded-xl border hover:border-primary/50 hover:bg-primary/5 transition-colors group">
                <p className="font-medium group-hover:text-primary transition-colors">{link.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{link.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
