"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Download, Share2, ExternalLink, Calendar, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MOCK_COURSES } from "@/lib/constants";
import { toast } from "@/hooks/use-toast";

const MOCK_CERTIFICATES = MOCK_COURSES.filter((c) => c.progress > 0).map((course, i) => ({
  id: `cert-${i + 1}`,
  courseTitle: course.title,
  technology: course.technology,
  completedAt: new Date(2025, 0 + i * 2, 15).toLocaleDateString("it-IT"),
  credentialId: `SF-${course.slug.toUpperCase()}-${2025}-${String(i + 1).padStart(4, "0")}`,
  hours: Math.round(course.duration / 60),
}));

export default function CertificatesPage() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleDownload = (cert: (typeof MOCK_CERTIFICATES)[number]) => {
    const win = window.open("", "_blank", "width=900,height=650");
    if (!win) {
      toast({ title: "Popup bloccato", description: "Abilita i popup per scaricare il certificato.", variant: "destructive" });
      return;
    }
    win.document.write(`<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <title>Certificato – ${cert.courseTitle}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Georgia', serif; background: #f8fafc; color: #0f172a; display: flex; align-items: center; justify-content: center; min-height: 100vh; padding: 40px; }
    .cert { max-width: 780px; width: 100%; background: white; border-radius: 24px; padding: 60px; position: relative; border: 1px solid #e2e8f0; box-shadow: 0 20px 60px rgba(0,0,0,0.08); }
    .stripe { position: absolute; top: 0; left: 0; right: 0; height: 6px; border-radius: 24px 24px 0 0; background: linear-gradient(90deg, #6366f1, #a855f7, #ec4899); }
    .logo { font-family: sans-serif; font-size: 22px; font-weight: 800; color: #6366f1; margin-bottom: 32px; }
    .label { font-family: sans-serif; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: #94a3b8; margin-bottom: 8px; }
    h1 { font-size: 32px; font-weight: 700; color: #0f172a; margin-bottom: 24px; line-height: 1.2; }
    .course { font-family: sans-serif; font-size: 20px; font-weight: 600; color: #6366f1; margin-bottom: 32px; }
    .divider { border: none; border-top: 1px solid #e2e8f0; margin: 32px 0; }
    .meta { font-family: sans-serif; display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .meta-item label { font-size: 11px; letter-spacing: 1px; text-transform: uppercase; color: #94a3b8; display: block; margin-bottom: 4px; }
    .meta-item span { font-size: 15px; font-weight: 600; color: #1e293b; }
    .credential { font-family: monospace; font-size: 12px; color: #64748b; margin-top: 32px; padding: 12px 16px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; }
    @media print {
      body { background: white; padding: 0; }
      .cert { box-shadow: none; border: none; padding: 40px; }
      .no-print { display: none; }
    }
    .actions { font-family: sans-serif; margin-top: 32px; display: flex; gap: 12px; }
    .btn { padding: 10px 24px; border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer; border: none; }
    .btn-primary { background: #6366f1; color: white; }
    .btn-outline { background: transparent; color: #64748b; border: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class="cert">
    <div class="stripe"></div>
    <div class="logo">Stack<span>Forge</span></div>
    <div class="label">Certificato di completamento</div>
    <h1>Hai completato con successo il corso</h1>
    <div class="course">${cert.courseTitle}</div>
    <hr class="divider">
    <div class="meta">
      <div class="meta-item"><label>Tecnologia</label><span>${cert.technology}</span></div>
      <div class="meta-item"><label>Ore di studio</label><span>${cert.hours} ore</span></div>
      <div class="meta-item"><label>Data completamento</label><span>${cert.completedAt}</span></div>
      <div class="meta-item"><label>Piattaforma</label><span>StackForge</span></div>
    </div>
    <div class="credential">ID credenziale: ${cert.credentialId}</div>
    <div class="actions no-print">
      <button class="btn btn-primary" onclick="window.print()">Stampa / Salva PDF</button>
      <button class="btn btn-outline" onclick="window.close()">Chiudi</button>
    </div>
  </div>
</body>
</html>`);
    win.document.close();
    toast({ title: "Certificato pronto", description: "Usa 'Stampa → Salva come PDF' per scaricare il certificato." });
  };

  const handleShare = async (cert: (typeof MOCK_CERTIFICATES)[number]) => {
    const text = `Ho completato ${cert.courseTitle} su StackForge. Credenziale: ${cert.credentialId}`;
    if (navigator.share) {
      await navigator.share({ title: cert.courseTitle, text });
    } else {
      await navigator.clipboard.writeText(text);
      toast({ title: "Testo copiato", description: "Il testo del certificato e stato copiato negli appunti." });
    }
  };

  const handleOpen = (cert: (typeof MOCK_CERTIFICATES)[number]) => {
    const verifierUrl = `https://stackforge.dev/verify/${cert.credentialId}`;
    window.open(verifierUrl, "_blank", "noopener,noreferrer");
    toast({ title: "Link di verifica aperto", description: cert.credentialId });
  };

  const handleCopyId = async (credentialId: string) => {
    await navigator.clipboard.writeText(credentialId);
    setActiveId(credentialId);
    toast({ title: "ID credenziale copiato", description: credentialId });
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold">Certificati</h1>
        <p className="text-muted-foreground mt-1">
          I tuoi attestati di completamento dei corsi
        </p>
      </motion.div>

      {MOCK_CERTIFICATES.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center py-16"
        >
          <div className="w-20 h-20 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <Award className="h-10 w-10 text-primary" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Nessun certificato ancora</h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            Completa un corso per ottenere il tuo primo certificato digitale verificabile.
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_CERTIFICATES.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              <Card className="relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-primary via-purple-500 to-pink-500" />
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <Badge variant="secondary" className="mb-2">
                        {cert.technology}
                      </Badge>
                      <CardTitle className="text-lg">{cert.courseTitle}</CardTitle>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{cert.completedAt}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{cert.hours} ore</span>
                    </div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3 font-mono text-xs text-muted-foreground flex items-center justify-between gap-3">
                    <span>ID: {cert.credentialId}</span>
                    <button
                      onClick={() => handleCopyId(cert.credentialId)}
                      className="text-primary hover:underline"
                    >
                      {activeId === cert.credentialId ? "Copiato" : "Copia ID"}
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1" onClick={() => handleDownload(cert)}>
                      <Download className="h-4 w-4 mr-1" />
                      Scarica PDF
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleShare(cert)}>
                      <Share2 className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleOpen(cert)}>
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
