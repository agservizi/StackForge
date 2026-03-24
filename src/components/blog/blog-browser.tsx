"use client";

import { useDeferredValue, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import type { BlogMeta } from "@/lib/blog";

const categoryThemes: Record<
  BlogMeta["category"],
  {
    badge: string;
    glow: string;
  }
> = {
  TypeScript: {
    badge: "border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-300",
    glow: "bg-blue-500/20",
  },
  React: {
    badge: "border-cyan-500/20 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
    glow: "bg-cyan-500/20",
  },
  "Next.js": {
    badge: "border-slate-500/20 bg-slate-500/10 text-slate-700 dark:text-slate-200",
    glow: "bg-slate-500/20",
  },
  DevOps: {
    badge: "border-orange-500/20 bg-orange-500/10 text-orange-700 dark:text-orange-300",
    glow: "bg-orange-500/20",
  },
  Database: {
    badge: "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    glow: "bg-emerald-500/20",
  },
  CSS: {
    badge: "border-fuchsia-500/20 bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300",
    glow: "bg-fuchsia-500/20",
  },
  HTML: {
    badge: "border-orange-500/20 bg-orange-500/10 text-orange-700 dark:text-orange-300",
    glow: "bg-orange-500/20",
  },
  JavaScript: {
    badge: "border-yellow-500/25 bg-yellow-500/10 text-yellow-700 dark:text-yellow-300",
    glow: "bg-yellow-500/20",
  },
  API: {
    badge: "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-300",
    glow: "bg-rose-500/20",
  },
  Git: {
    badge: "border-red-500/20 bg-red-500/10 text-red-700 dark:text-red-300",
    glow: "bg-red-500/20",
  },
  Sicurezza: {
    badge: "border-lime-500/20 bg-lime-500/10 text-lime-700 dark:text-lime-300",
    glow: "bg-lime-500/20",
  },
};

function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

type BlogBrowserProps = {
  posts: BlogMeta[];
  categories: string[];
  tags: string[];
};

export function BlogBrowser({ posts, categories, tags }: BlogBrowserProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("Tutti");
  const [activeTag, setActiveTag] = useState<string>("Tutti");
  const deferredQuery = useDeferredValue(query);

  const normalizedQuery = deferredQuery.trim().toLowerCase();

  const filteredPosts = posts.filter((post) => {
    const matchesCategory = activeCategory === "Tutti" || post.category === activeCategory;
    const matchesTag = activeTag === "Tutti" || post.tags.includes(activeTag);
    const haystack = [post.title, post.excerpt, post.category, post.eyebrow, ...post.tags]
      .join(" ")
      .toLowerCase();
    const matchesQuery = normalizedQuery.length === 0 || haystack.includes(normalizedQuery);

    return matchesCategory && matchesTag && matchesQuery;
  });

  const hasFilters = query.length > 0 || activeCategory !== "Tutti" || activeTag !== "Tutti";

  return (
    <section className="mt-16 space-y-6">
      <div className="flex flex-col gap-4 rounded-[1.75rem] border border-border/70 bg-card/75 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] backdrop-blur sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold sm:text-2xl">Esplora articoli</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Cerca per titolo, tema o tag e filtra rapidamente il contenuto.
            </p>
          </div>
          <div className="text-sm text-muted-foreground">
            {filteredPosts.length} risultati
          </div>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cerca per titolo, tecnologia o workflow..."
            className="h-12 rounded-2xl border-border/70 bg-background/80 pl-11 pr-12"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Pulisci ricerca"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {["Tutti", ...categories].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={
                  category === activeCategory
                    ? "rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary"
                    : "rounded-full border border-border/70 bg-background/70 px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary/20 hover:text-foreground"
                }
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {["Tutti", ...tags].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                className={
                  tag === activeTag
                    ? "rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 text-sm font-medium text-cyan-700 dark:text-cyan-300"
                    : "rounded-full border border-border/70 bg-background/70 px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-cyan-400/20 hover:text-foreground"
                }
              >
                {tag}
              </button>
            ))}
          </div>

          {hasFilters ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("Tutti");
                setActiveTag("Tutti");
              }}
              className="text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              Resetta filtri
            </button>
          ) : null}
        </div>
      </div>

      {filteredPosts.length > 0 ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {filteredPosts.map((post) => {
            const theme = categoryThemes[post.category];

            return (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <Card className="group h-full cursor-pointer overflow-hidden border-border/70 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
                  <CardContent className="p-0">
                    <div className="relative h-48 overflow-hidden border-b border-border/60">
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        sizes="(min-width: 1024px) 50vw, 100vw"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(15,23,42,0.1)_58%,rgba(15,23,42,0.62)_100%)]" />
                      <div className={`absolute right-6 top-5 h-24 w-24 rounded-full blur-3xl ${theme.glow}`} />
                      <div className="absolute left-6 top-5">
                        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/80">
                          {post.eyebrow}
                        </p>
                      </div>
                      <div className="absolute bottom-5 left-6 flex flex-wrap gap-2">
                        <span className={`rounded-full border px-2.5 py-1 text-xs font-medium backdrop-blur ${theme.badge}`}>
                          {post.category}
                        </span>
                        {post.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/25 bg-white/12 px-2.5 py-1 text-xs text-white backdrop-blur"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-5 p-6">
                      <div className="min-w-0 flex-1">
                        <div className="mb-4 flex flex-wrap items-center gap-3">
                          <span className="text-xs text-muted-foreground">{formatPostDate(post.publishedAt)}</span>
                          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Clock className="h-3.5 w-3.5" />
                            {post.readTime}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold leading-snug transition-colors group-hover:text-primary sm:text-xl">
                          {post.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-[15px]">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="shrink-0 self-end">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background transition-all duration-300 group-hover:border-primary/35 group-hover:bg-primary/5">
                          <ArrowRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-[1.75rem] border border-dashed border-border/70 bg-card/55 p-10 text-center">
          <h3 className="text-lg font-semibold">Nessun articolo trovato</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Prova a cambiare ricerca o a rimuovere qualche filtro.
          </p>
        </div>
      )}
    </section>
  );
}
