import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
    }

    const enrollments = await db.enrollment.findMany({
      where: { userId: session.user.id },
      include: { course: { select: { id: true, slug: true, title: true } } },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ enrollments });
  } catch {
    return NextResponse.json({ error: "Errore server" }, { status: 500 });
  }
}

// POST /api/enrollment — enroll in a course
export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
    }

    const { courseId, courseSlug } = await req.json();
    if (!courseId && !courseSlug) {
      return NextResponse.json({ error: "courseId o courseSlug richiesto" }, { status: 400 });
    }

    const course = courseId
      ? await db.course.findUnique({ where: { id: courseId } })
      : await db.course.findUnique({ where: { slug: courseSlug } });

    if (!course) {
      return NextResponse.json({ error: "Corso non trovato" }, { status: 404 });
    }

    const enrollment = await db.enrollment.upsert({
      where: {
        userId_courseId: { userId: session.user.id, courseId: course.id },
      },
      create: { userId: session.user.id, courseId: course.id },
      update: { lastAccessAt: new Date() },
    });

    return NextResponse.json({ enrollment, course: { id: course.id, slug: course.slug, title: course.title } });
  } catch {
    return NextResponse.json({ error: "Errore server" }, { status: 500 });
  }
}
