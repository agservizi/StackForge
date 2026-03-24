import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
    }

    const exerciseId = request.nextUrl.searchParams.get("id");
    if (!exerciseId) {
      return NextResponse.json({ error: "id richiesto" }, { status: 400 });
    }

    const exercise = await db.exercise.findUnique({ where: { slug: exerciseId } });
    if (!exercise) {
      return NextResponse.json({ error: "Esercizio non trovato" }, { status: 404 });
    }

    const submission = await db.exerciseSubmission.findFirst({
      where: {
        userId: session.user.id,
        exerciseId: exercise.id,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ submission });
  } catch {
    return NextResponse.json({ submission: null, demo: true });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
    }

    const { exerciseId, code, passed, score } = await request.json();
    if (!exerciseId || !code) {
      return NextResponse.json({ error: "Dati mancanti" }, { status: 400 });
    }

    const exercise = await db.exercise.findUnique({ where: { slug: exerciseId } });
    if (!exercise) {
      return NextResponse.json({ error: "Esercizio non trovato" }, { status: 404 });
    }

    const submission = await db.exerciseSubmission.create({
      data: {
        userId: session.user.id,
        exerciseId: exercise.id,
        code,
        passed: Boolean(passed),
        score: Number(score) || 0,
      },
    });

    return NextResponse.json({ success: true, submission });
  } catch {
    return NextResponse.json({ success: true, demo: true });
  }
}