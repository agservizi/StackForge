import { Wrench, ExternalLink, Star } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata = { title: "Strumenti – StackForge" };

const categories = [
  {
    title: "Editor & IDE",
    tools: [
      {
        name: "VS Code",
        desc: "L'editor più usato dai developer. Estensioni, debugging integrato e supporto Git.",
        href: "https://code.visualstudio.com",
        badge: "Gratuito",
        recommended: true,
      },
      {
        name: "WebStorm",
        desc: "IDE professionale di JetBrains con refactoring avanzato e analisi statica del codice.",
        href: "https://www.jetbrains.com/webstorm",
        badge: "A pagamento",
        recommended: false,
      },
    ],
  },
  {
    title: "Design & UI",
    tools: [
      {
        name: "Figma",
        desc: "Strumento di design collaborativo per prototipi, wireframe e sistemi di design.",
        href: "https://figma.com",
        badge: "Freemium",
        recommended: true,
      },
      {
        name: "shadcn/ui",
        desc: "Componenti UI accessibili e personalizzabili basati su Radix UI e Tailwind CSS.",
        href: "https://ui.shadcn.com",
        badge: "Open Source",
        recommended: true,
      },
    ],
  },
  {
    title: "Versioning & Collaborazione",
    tools: [
      {
        name: "GitHub",
        desc: "Piattaforma leader per hosting del codice, CI/CD e collaborazione open source.",
        href: "https://github.com",
        badge: "Freemium",
        recommended: true,
      },
      {
        name: "GitLens",
        desc: "Estensione VS Code per visualizzare history, blame e confronti tra branch in modo avanzato.",
        href: "https://gitlens.amod.io",
        badge: "Freemium",
        recommended: false,
      },
    ],
  },
  {
    title: "Testing",
    tools: [
      {
        name: "Vitest",
        desc: "Framework di testing velocissimo compatibile con Vite, con API compatibile con Jest.",
        href: "https://vitest.dev",
        badge: "Open Source",
        recommended: true,
      },
      {
        name: "Playwright",
        desc: "Testing end-to-end cross-browser per app web moderne. Supporta Chrome, Firefox e Safari.",
        href: "https://playwright.dev",
        badge: "Open Source",
        recommended: false,
      },
    ],
  },
  {
    title: "Database & Backend",
    tools: [
      {
        name: "Prisma",
        desc: "ORM moderno per Node.js e TypeScript con migrazioni, type safety e Prisma Studio.",
        href: "https://www.prisma.io",
        badge: "Open Source",
        recommended: true,
      },
      {
        name: "Supabase",
        desc: "Alternativa open source a Firebase con PostgreSQL, Auth, Storage e realtime.",
        href: "https://supabase.com",
        badge: "Freemium",
        recommended: true,
      },
    ],
  },
  {
    title: "Deploy & DevOps",
    tools: [
      {
        name: "Vercel",
        desc: "Piattaforma di deploy ottimizzata per Next.js con edge network globale e preview deployments.",
        href: "https://vercel.com",
        badge: "Freemium",
        recommended: true,
      },
      {
        name: "Docker",
        desc: "Containerizzazione delle applicazioni per ambienti riproducibili in sviluppo e produzione.",
        href: "https://docker.com",
        badge: "Freemium",
        recommended: false,
      },
    ],
  },
];

const badgeColors: Record<string, string> = {
  Gratuito: "bg-green-500/10 text-green-500 border-green-500/20",
  Freemium: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  "A pagamento": "bg-orange-500/10 text-orange-500 border-orange-500/20",
  "Open Source": "bg-purple-500/10 text-purple-500 border-purple-500/20",
};

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <Wrench className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Strumenti</h1>
          <p className="text-muted-foreground">I tool consigliati per il tuo stack da developer professionista</p>
        </div>
      </div>

      <p className="text-muted-foreground mt-2 mb-12 max-w-2xl">
        Una selezione curata degli strumenti più usati e apprezzati dalla community StackForge. Ogni tool è stato scelto per qualità, affidabilità e integrazione con i percorsi di apprendimento della piattaforma.
      </p>

      <div className="space-y-10">
        {categories.map((cat) => (
          <div key={cat.title}>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              {cat.title}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {cat.tools.map((tool) => (
                <a
                  key={tool.name}
                  href={tool.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Card className="h-full hover:border-primary/50 transition-colors group cursor-pointer">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold group-hover:text-primary transition-colors">
                            {tool.name}
                          </h3>
                          {tool.recommended && (
                            <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${badgeColors[tool.badge]}`}>
                            {tool.badge}
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{tool.desc}</p>
                    </CardContent>
                  </Card>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-muted-foreground mt-12 pt-8 border-t">
        ★ = consigliato dalla community StackForge. I link sono esterni e portano ai siti ufficiali degli strumenti.
      </p>
    </div>
  );
}
