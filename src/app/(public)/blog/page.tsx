import Image from "next/image";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import Link from "next/link";
import { BlogBrowser } from "@/components/blog/blog-browser";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  getAllPostMetas,
  formatPostDate,
  getAllCategories,
  getAllTags,
  getCategoryTheme,
  getFeaturedPostMetas,
  getLatestPostMetas,
} from "@/lib/blog";

export const metadata = { title: "Blog – StackForge" };
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function BlogPage() {
  const allPosts = getAllPostMetas();
  const featured = getFeaturedPostMetas();
  const rest = getLatestPostMetas();
  const categories = getAllCategories();
  const tags = getAllTags();
  const stats = [
    { value: String(allPosts.length), label: "Articoli live" },
    { value: String(categories.length), label: "Topic chiave" },
    { value: "Weekly", label: "Nuovi insight" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-20">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 px-6 py-10 text-white shadow-[0_30px_120px_rgba(15,23,42,0.24)] sm:px-8 sm:py-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.22),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.22),transparent_30%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 backdrop-blur">
                <BookOpen className="h-6 w-6 text-cyan-300" />
              </div>
              <Badge className="border-white/15 bg-white/10 text-white backdrop-blur">
                Engineering Journal
              </Badge>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Blog</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Guide, architetture e workflow pratici per frontend, backend e shipping reale. Ogni articolo nasce per essere utile in un progetto, non solo interessante da leggere.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {stats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/8 px-4 py-4 backdrop-blur">
                <p className="text-2xl font-semibold text-white">{item.value}</p>
                <p className="mt-1 text-sm text-slate-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {featured.map((post) => {
          const theme = getCategoryTheme(post.category);

          return (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className="group relative h-full overflow-hidden border-white/10 bg-white/70 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:shadow-[0_30px_90px_rgba(34,211,238,0.14)] dark:bg-slate-950/65">
                <div className="relative h-52 overflow-hidden border-b border-white/10">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.08),rgba(2,6,23,0.28)_58%,rgba(2,6,23,0.72))]" />
                  <div className={`absolute right-6 top-6 h-24 w-24 rounded-full blur-3xl ${theme.glow}`} />
                  <div className="absolute left-6 top-6 right-6 flex items-center justify-between gap-4">
                    <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
                      {post.eyebrow}
                    </p>
                    <Badge
                      variant="secondary"
                      className="border border-white/20 bg-white/70 text-slate-900 backdrop-blur dark:bg-white/10 dark:text-white"
                    >
                      In evidenza
                    </Badge>
                  </div>
                  <div className="absolute bottom-6 left-6 flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${theme.badge}`}>
                      {post.category}
                    </span>
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-300/70 bg-white/75 px-2.5 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <CardHeader className="relative px-6 pb-4 pt-6">
                  <h2 className="max-w-xl text-2xl font-semibold leading-tight transition-colors group-hover:text-primary">
                    {post.title}
                  </h2>
                </CardHeader>
                <CardContent className="relative px-6 pb-6">
                  <p className="mb-6 text-sm leading-7 text-muted-foreground">{post.excerpt}</p>
                  <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatPostDate(post.publishedAt)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-2 font-medium text-primary">
                      Apri articolo
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <BlogBrowser posts={rest} categories={categories} tags={tags} />
    </div>
  );
}
