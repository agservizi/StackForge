import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

type LearnPageItem = {
  title: string;
  description: string;
  meta: string;
};

type LearnPageProps = {
  badge: string;
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  stats: ReadonlyArray<{ value: string; label: string }>;
  bullets: ReadonlyArray<string>;
  items: ReadonlyArray<LearnPageItem>;
  appHref: string;
  appLabel: string;
};

export function LearnPage({
  badge,
  title,
  description,
  icon: Icon,
  gradient,
  stats,
  bullets,
  items,
  appHref,
  appLabel,
}: LearnPageProps) {
  const floatingTags = items.slice(0, 4).map((item) => item.meta);
  const spotlightItems = items.slice(0, 3);
  const floatingTagClasses = [
    "left-[8%] top-[18%] xl:left-[10%] xl:top-[20%]",
    "right-[10%] top-[24%] xl:right-[9%] xl:top-[26%]",
    "left-[12%] bottom-[18%] xl:left-[14%] xl:bottom-[14%]",
    "right-[12%] bottom-[16%] xl:right-[14%] xl:bottom-[14%]",
  ];

  return (
    <div className="overflow-x-hidden overflow-y-visible">
      <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden px-4 pb-16 pt-24 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.05)_1px,transparent_1px)] bg-[size:64px_64px]" />
          <div className="absolute left-1/2 top-0 h-[760px] w-[920px] -translate-x-1/2 rounded-full bg-gradient-to-br from-cyan-400/14 via-primary/10 to-transparent blur-3xl" />
          <div className="absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-gradient-to-tl from-fuchsia-500/8 to-transparent blur-3xl" />
        </div>

        {floatingTags.map((tag, index) => (
          <div
            key={`${tag}-${index}`}
            className={`pointer-events-none absolute hidden rounded-full border border-white/15 bg-slate-950/55 px-4 py-2 text-xs font-mono text-cyan-200 shadow-[0_10px_35px_rgba(15,23,42,0.35)] backdrop-blur-md 2xl:block ${floatingTagClasses[index] ?? ""}`}
          >
            {tag}
          </div>
        ))}

        <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)]">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 backdrop-blur">
                <Icon className="h-6 w-6 text-white" />
              </div>
              <Badge className="border-white/15 bg-white/10 text-white backdrop-blur">{badge}</Badge>
            </div>

            <h1 className="max-w-5xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              {title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Badge className="gap-2 border border-white/10 bg-white/8 px-4 py-1.5 text-sm text-white backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                Esperienza pubblica coordinata con la homepage
              </Badge>
            </div>

            <div className="relative z-10 mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href={appHref}>
                <Button variant="gradient" size="xl" className="gap-2">
                  {appLabel}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/register">
                <Button
                  variant="outline"
                  size="xl"
                  className="border-white/15 bg-white/5 text-white hover:bg-white/10"
                >
                  Crea account
                </Button>
              </Link>
            </div>

            <div className="relative z-10 mt-14 flex flex-wrap justify-center gap-8 sm:gap-16 lg:justify-start">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <p className="bg-gradient-to-r from-primary via-cyan-300 to-fuchsia-400 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-slate-950/70 p-4 shadow-[0_30px_120px_rgba(15,23,42,0.55)] backdrop-blur-xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.2),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.16),transparent_34%)]" />
              <div className="relative rounded-3xl border border-white/10 bg-slate-950/80">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-cyan-200/80">
                    preview
                  </div>
                </div>

                <div className="space-y-4 p-5">
                  {spotlightItems.map((item, index) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-200/75">
                          {item.meta}
                        </p>
                        <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-slate-300">
                          0{index + 1}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <Badge variant="secondary" className="mb-4">
              Panoramica
            </Badge>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Lo stesso pattern della homepage, ma con un focus dedicato
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Ogni area `/learn` introduce la funzionalita in chiave pubblica e prepara l’ingresso naturale
              nell’esperienza completa dell’app.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
            <Card className="border-border/70 bg-card/80 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
              <CardHeader>
                <h2 className="text-xl font-semibold">Cosa trovi dentro</h2>
              </CardHeader>
              <CardContent className="space-y-4">
                {bullets.map((bullet) => (
                  <div key={bullet} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <p className="text-sm leading-7 text-muted-foreground">{bullet}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
              {items.map((item) => (
                <Card
                  key={item.title}
                  className="h-full border-border/70 bg-card/70 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_18px_50px_rgba(15,23,42,0.08)]"
                >
                  <CardContent className="p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                      {item.meta}
                    </p>
                    <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 px-6 py-10 text-white shadow-[0_30px_120px_rgba(15,23,42,0.24)] sm:px-8 sm:py-12">
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_40%,rgba(15,23,42,0.28))]" />
            <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <Badge className="border-white/15 bg-white/10 text-white backdrop-blur">
                  Ready to dive deeper
                </Badge>
                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                  Quando vuoi passare dalla panoramica all’azione, l’area app e gia pronta.
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-300">
                  Entra nell’esperienza completa per progressi, tracking, pratica guidata e contenuti operativi.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href={appHref}>
                  <Button variant="gradient" size="xl" className="gap-2">
                    {appLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/register">
                  <Button
                    variant="outline"
                    size="xl"
                    className="border-white/15 bg-white/5 text-white hover:bg-white/10"
                  >
                    Inizia gratis
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
