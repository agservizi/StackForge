import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

// GET /api/progress — get user's progress data
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
    }

    const [enrollments, lessonProgress, badges] = await Promise.all([
      db.enrollment.findMany({
        where: { userId: session.user.id },
        include: { course: { select: { title: true, slug: true } } },
      }),
      db.lessonProgress.findMany({
        where: { userId: session.user.id, completed: true },
        select: { lessonId: true },
      }),
      db.userBadge.findMany({
        where: { userId: session.user.id },
        include: { badge: true },
      }),
    ]);

    return NextResponse.json({
      enrollments,
      completedLessons: lessonProgress.map((lp: { lessonId: string }) => lp.lessonId),
      badges: badges.map((ub: { badge: unknown }) => ub.badge),
    });
  } catch {
    return NextResponse.json({ error: "Errore server" }, { status: 500 });
  }
}

// POST /api/progress — update lesson progress
export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
    }

    const { lessonId, completed } = await req.json();
    if (!lessonId) {
      return NextResponse.json({ error: "lessonId richiesto" }, { status: 400 });
    }

    const progress = await db.lessonProgress.upsert({
      where: {
        userId_lessonId: { userId: session.user.id, lessonId },
      },
      create: {
        userId: session.user.id,
        lessonId,
        completed: completed ?? true,
        completedAt: completed ? new Date() : null,
      },
      update: {
        completed: completed ?? true,
        completedAt: completed ? new Date() : null,
      },
    });

    return NextResponse.json({ progress });
  } catch {
    return NextResponse.json({ error: "Errore server" }, { status: 500 });
  }
}
