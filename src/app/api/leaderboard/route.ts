import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

function deriveLevel(score: number) {
  return Math.max(1, Math.floor(score / 500));
}

export async function GET() {
  try {
    const session = await auth();

    const users = await db.user.findMany({
      include: {
        progress: { where: { completed: true }, select: { id: true } },
        projectProgress: { where: { completed: true }, select: { id: true } },
        exerciseSubmissions: { where: { passed: true }, select: { score: true } },
        badges: { select: { id: true } },
      },
      take: 20,
    });

    const leaderboard = users
      .map((user) => {
        const lessonBonus = user.progress.length * 45;
        const projectBonus = user.projectProgress.length * 180;
        const exerciseBonus = user.exerciseSubmissions.reduce((sum, submission) => sum + submission.score, 0);
        const totalXp = user.xp + lessonBonus + projectBonus + exerciseBonus;

        return {
          id: user.id,
          name: user.name || user.email,
          avatar: (user.name || user.email).split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase(),
          xp: totalXp,
          level: deriveLevel(totalXp),
          streak: user.streak,
          courses: user.progress.length,
          badges: user.badges.length,
        };
      })
      .sort((a, b) => b.xp - a.xp)
      .map((user, index) => ({ ...user, rank: index + 1 }));

    const sessionUserId = session?.user?.id;
    const currentUser = sessionUserId ? leaderboard.find((user) => user.id === sessionUserId) : null;

    return NextResponse.json({ leaderboard, currentUser });
  } catch {
    return NextResponse.json({ leaderboard: [], currentUser: null, demo: true });
  }
}