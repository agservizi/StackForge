import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Email non valida" }, { status: 400 });
    }

    // Always return success to avoid user enumeration attacks.
    // In production: generate a reset token, save it to DB, send email via SMTP.
    try {
      await db.user.findUnique({ where: { email } });
      // If user exists: generate token & send email (not yet implemented - requires SMTP config)
    } catch {
      // DB not available — still return success
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Errore interno del server" }, { status: 500 });
  }
}
