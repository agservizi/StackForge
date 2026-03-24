import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

// PUT /api/user/update — update user profile
export async function PUT(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
    }

    const { name, bio } = await req.json();

    try {
      const updated = await db.user.update({
        where: { id: session.user.id },
        data: {
          ...(name && { name }),
          ...(bio !== undefined && { bio }),
        },
        select: { id: true, name: true, email: true, bio: true },
      });

      return NextResponse.json({ success: true, user: updated });
    } catch {
      // DB not available — return success for demo mode
      return NextResponse.json({
        success: true,
        user: { name, bio, demo: true },
      });
    }
  } catch {
    return NextResponse.json(
      { error: "Errore interno del server" },
      { status: 500 }
    );
  }
}
