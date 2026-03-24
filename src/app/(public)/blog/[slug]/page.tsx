import Image from "next/image";
import { ArrowLeft, BookOpen, Calendar, Clock, Sparkles } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  formatPostDate,
  getAllPosts,
  getCategoryTheme,
  getPostBySlug,
  getRelatedCourses,
  getRelatedPosts,
} from "@/lib/blog";
import { LEVELS } from "@/lib/constants";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Articolo non trovato – StackForge" };
  }

  return {
    title: `${post.title} – Blog StackForge`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const Content = post.Content;
  const relatedPosts = getRelatedPosts(post);
  const relatedCourses = getRelatedCourses(post);
  const theme = getCategoryTheme(post.category);

  return (
    <div className="mx-auto max-w-4xl px-4 py-20">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Torna al blog
      </Link>

      <article className="mt-8 space-y-8">
        <header className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 px-6 py-8 text-white shadow-[0_28px_90px_rgba(15,23,42,0.22)] sm:px-8 sm:py-10">
          <div className="absolute inset-0">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 896px, 100vw"
              priority
            />
            <div className={`absolute inset-0 bg-gradient-to-br ${theme.panel}`} />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(15,23,42,0.26),rgba(15,23,42,0.12)_35%,rgba(15,23,42,0.72))]" />
          </div>
          <div className={`absolute right-8 top-8 h-28 w-28 rounded-full blur-3xl ${theme.glow}`} />
          <div className="relative space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <Badge className={`rounded-full border ${theme.badge}`}>{post.category}</Badge>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-200 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                {post.eyebrow}
              </span>
            </div>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">{post.title}</h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">{post.excerpt}</p>
            <div className="flex flex-wrap items-center gap-5 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {formatPostDate(post.publishedAt)}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {post.readTime}
              </span>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/12 bg-white/10 px-3 py-1 text-xs text-slate-200 backdrop-blur"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        <Card className="border-white/10 bg-card/80 shadow-[0_20px_70px_rgba(15,23,42,0.08)]">
          <CardContent className="p-6 sm:p-8">
            <div className="mdx-content">
              <Content />
            </div>
          </CardContent>
        </Card>

        {relatedCourses.length > 0 ? (
          <section className="space-y-5">
            <div>
              <h2 className="text-2xl font-semibold">Corsi collegati</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Se vuoi trasformare questo articolo in un percorso pratico, questi corsi del catalogo sono il passo naturale.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {relatedCourses.map((course) => (
                <Link key={course.id} href={`/courses/${course.slug}`}>
                  <Card className="group h-full overflow-hidden border-border/70 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
                    <div className="relative h-36 overflow-hidden border-b border-border/60 bg-slate-950">
                      <Image
                        src={course.visual}
                        alt={course.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        sizes="(min-width: 768px) 33vw, 100vw"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.08),rgba(15,23,42,0.62))]" />
                      <div className="absolute left-4 top-4 flex items-center gap-2">
                        <span className="rounded-full border border-white/20 bg-white/12 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
                          {course.technology}
                        </span>
                        <span className="rounded-full border border-white/20 bg-white/12 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
                          {LEVELS[course.level].label}
                        </span>
                      </div>
                    </div>
                    <CardContent className="space-y-4 p-5">
                      <div>
                        <h3 className="text-base font-semibold leading-snug transition-colors group-hover:text-primary">
                          {course.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {course.description}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-3.5 w-3.5" />
                          {course.modules} moduli
                        </span>
                        <span>{course.lessons} lezioni</span>
                        <span>{Math.round(course.duration / 60)}h</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {relatedPosts.length > 0 ? (
          <section className="space-y-5">
            <div>
              <h2 className="text-2xl font-semibold">Articoli correlati</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Continua su temi affini per tenere il filo tra stack e workflow.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {relatedPosts.map((relatedPost) => {
                const relatedTheme = getCategoryTheme(relatedPost.category);

                return (
                  <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`}>
                    <Card className="group h-full overflow-hidden border-border/70 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
                      <div className={`h-24 bg-gradient-to-br ${relatedTheme.panel}`} />
                      <CardContent className="space-y-4 p-5">
                        <div className="flex flex-wrap gap-2">
                          <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${relatedTheme.badge}`}>
                            {relatedPost.category}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-base font-semibold leading-snug transition-colors group-hover:text-primary">
                            {relatedPost.title}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            {relatedPost.excerpt}
                          </p>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{formatPostDate(relatedPost.publishedAt)}</span>
                          <span>{relatedPost.readTime}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </section>
        ) : null}
      </article>
    </div>
  );
}
