import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import bcrypt from "bcryptjs";

// PUT /api/user/password — change user password
export async function PUT(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
    }

    const { currentPassword, newPassword } = await req.json();

    if (!currentPassword || !newPassword) {
      return NextResponse.json({ error: "Tutti i campi sono obbligatori" }, { status: 400 });
    }

    if (newPassword.length < 8) {
      return NextResponse.json({ error: "La nuova password deve essere di almeno 8 caratteri" }, { status: 400 });
    }

    try {
      const user = await db.user.findUnique({ where: { id: session.user.id } });

      if (!user || !user.password) {
        return NextResponse.json(
          { error: "Impossibile cambiare la password per account OAuth" },
          { status: 400 }
        );
      }

      const isValid = await bcrypt.compare(currentPassword, user.password);
      if (!isValid) {
        return NextResponse.json({ error: "Password attuale non corretta" }, { status: 400 });
      }

      const hashed = await bcrypt.hash(newPassword, 12);
      await db.user.update({
        where: { id: session.user.id },
        data: { password: hashed },
      });

      return NextResponse.json({ success: true });
    } catch {
      // DB not available
      return NextResponse.json({ error: "Servizio non disponibile. Riprova più tardi." }, { status: 503 });
    }
  } catch {
    return NextResponse.json({ error: "Errore interno del server" }, { status: 500 });
  }
}
