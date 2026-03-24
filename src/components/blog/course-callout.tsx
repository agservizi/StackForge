import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { LEVELS, MOCK_COURSES } from "@/lib/constants";
import { getCourseVisual } from "@/lib/course-visuals";

type CourseCalloutProps = {
  slug: string;
  title?: string;
};

export function CourseCallout({ slug, title = "Corso consigliato" }: CourseCalloutProps) {
  const course = MOCK_COURSES.find((item) => item.slug === slug);

  if (!course) {
    return null;
  }

  return (
    <Card className="my-8 overflow-hidden border-primary/15 bg-card/85 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
      <div className="grid gap-0 md:grid-cols-[220px_1fr]">
        <div className="relative min-h-[180px] border-b border-border/60 bg-slate-950 md:border-b-0 md:border-r">
          <Image
            src={getCourseVisual(course)}
            alt={course.title}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 220px, 100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.12),rgba(15,23,42,0.72))]" />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <Badge className="border-white/15 bg-white/12 text-white backdrop-blur">
              {course.technology}
            </Badge>
            <Badge className="border-white/15 bg-white/12 text-white backdrop-blur">
              {LEVELS[course.level].label}
            </Badge>
          </div>
        </div>

        <CardContent className="p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
            {title}
          </p>
          <h3 className="mt-3 text-xl font-semibold">{course.title}</h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            {course.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5" />
              {course.modules} moduli
            </span>
            <span>{course.lessons} lezioni</span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {Math.round(course.duration / 60)}h
            </span>
          </div>

          <Link
            href={`/courses/${course.slug}`}
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            Vai al corso
            <ArrowRight className="h-4 w-4" />
          </Link>
        </CardContent>
      </div>
    </Card>
  );
}
