import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
    }

    const slug = request.nextUrl.searchParams.get("slug");
    if (!slug) {
      return NextResponse.json({ error: "slug richiesto" }, { status: 400 });
    }

    const project = await db.project.findUnique({ where: { slug } });
    if (!project) {
      return NextResponse.json({ error: "Progetto non trovato" }, { status: 404 });
    }

    const progress = await db.projectProgress.findUnique({
      where: {
        userId_projectId: {
          userId: session.user.id,
          projectId: project.id,
        },
      },
    });

    return NextResponse.json({
      progress: {
        currentStep: progress?.currentStep ?? 0,
        completed: progress?.completed ?? false,
      },
    });
  } catch {
    return NextResponse.json({ progress: { currentStep: 0, completed: false, demo: true } });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
    }

    const { slug, currentStep, completed } = await request.json();
    if (!slug) {
      return NextResponse.json({ error: "slug richiesto" }, { status: 400 });
    }

    const project = await db.project.findUnique({ where: { slug } });
    if (!project) {
      return NextResponse.json({ error: "Progetto non trovato" }, { status: 404 });
    }

    const progress = await db.projectProgress.upsert({
      where: {
        userId_projectId: {
          userId: session.user.id,
          projectId: project.id,
        },
      },
      create: {
        userId: session.user.id,
        projectId: project.id,
        currentStep: currentStep ?? 0,
        completed: Boolean(completed),
        completedAt: completed ? new Date() : null,
      },
      update: {
        currentStep: currentStep ?? 0,
        completed: Boolean(completed),
        completedAt: completed ? new Date() : null,
      },
    });

    return NextResponse.json({ success: true, progress });
  } catch {
    return NextResponse.json({ success: true, demo: true });
  }
}