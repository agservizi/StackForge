import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { getDocPage, getAllDocSlugs, docsNav } from "@/lib/docs-data";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllDocSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = getDocPage(slug);
  if (!page) return {};
  return { title: `${page.title} – StackForge Docs` };
}

export default async function DocSlugPage({ params }: Props) {
  const { slug } = await params;
  const page = getDocPage(slug);
  if (!page) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 lg:py-20">
      <div className="flex gap-10">
        {/* Sidebar */}
        <aside className="hidden lg:block w-60 shrink-0">
          <div className="sticky top-24 space-y-6">
            <Link
              href="/docs"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Documentazione
            </Link>

            {docsNav.map((section) => (
              <div key={section.category}>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  {section.category}
                </p>
                <ul className="space-y-0.5">
                  {section.items.map((item) => {
                    const isActive = item.href === `/docs/${slug}`;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={cn(
                            "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm transition-colors",
                            isActive
                              ? "bg-primary/10 text-primary font-medium"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          )}
                        >
                          {isActive && <ChevronRight className="h-3 w-3 shrink-0" />}
                          <span className={isActive ? "" : "pl-4"}>{item.title}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 min-w-0">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-8">
            <Link href="/docs" className="hover:text-primary transition-colors">Docs</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-muted-foreground">{page.category}</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground">{page.title}</span>
          </nav>

          {/* Header */}
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
              {page.category}
            </p>
            <h1 className="text-3xl font-bold mb-3">{page.title}</h1>
            <p className="text-lg text-muted-foreground">{page.subtitle}</p>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            {page.sections.map((section, i) => (
              <section key={i} className="space-y-3">
                <h2 className="text-xl font-semibold">{section.heading}</h2>
                <p className="text-muted-foreground leading-relaxed">{section.body}</p>
                {section.list && (
                  <ul className="space-y-1.5 pl-4">
                    {section.list.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-muted-foreground">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Prev / Next */}
          <div className="mt-14 pt-8 border-t flex items-center justify-between gap-4">
            {page.prev ? (
              <Link
                href={page.prev.href}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
              >
                <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
                <span>{page.prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {page.next && (
              <Link
                href={page.next.href}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group ml-auto"
              >
                <span>{page.next.title}</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
