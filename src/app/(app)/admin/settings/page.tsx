"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings, Save, Globe, Shield, Mail, Bell, Palette,
  Database, Key, FileText, ToggleLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";

function Toggle({ checked, onChange, label, description }: {
  checked: boolean; onChange: (v: boolean) => void; label: string; description?: string;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="text-sm font-medium">{label}</p>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition-colors ${checked ? "bg-primary" : "bg-muted"}`}
      >
        <span className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform ${checked ? "translate-x-5" : ""}`} />
      </button>
    </div>
  );
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    siteName: "StackForge",
    siteDescription: "Piattaforma e-learning per Full Stack Developers",
    registrationOpen: true,
    emailVerification: true,
    maintenanceMode: false,
    freeTrial: true,
    freeTrialDays: 7,
    maxCoursesFreePlan: 2,
    notifications: {
      email: true,
      push: true,
      streak: true,
      newCourses: false,
      weekly: true,
    },
  });

  const setNotificationPreference = (
    key: keyof typeof settings.notifications,
    value: boolean,
    label: string
  ) => {
    setSettings((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: value,
      },
    }));

    toast({
      title: value ? "Notifica attivata" : "Notifica disattivata",
      description: `${label}: ${value ? "salvata come attiva" : "salvata come disattivata"}.`,
    });
  };

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold mb-1">Impostazioni Piattaforma</h1>
        <p className="text-sm text-muted-foreground">Configura le impostazioni globali della piattaforma</p>
      </motion.div>

      {/* General */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2"><Globe className="h-4 w-4 text-primary" /> Generali</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Nome piattaforma</Label>
              <Input value={settings.siteName} onChange={(e) => setSettings({ ...settings, siteName: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Descrizione</Label>
              <Input value={settings.siteDescription} onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Registration */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2"><Shield className="h-4 w-4 text-primary" /> Registrazione e accesso</CardTitle>
        </CardHeader>
        <CardContent className="divide-y divide-border">
          <Toggle
            checked={settings.registrationOpen}
            onChange={(v) => setSettings({ ...settings, registrationOpen: v })}
            label="Registrazione aperta"
            description="Consenti ai nuovi utenti di registrarsi"
          />
          <Toggle
            checked={settings.emailVerification}
            onChange={(v) => setSettings({ ...settings, emailVerification: v })}
            label="Verifica email"
            description="Richiedi la verifica dell'email alla registrazione"
          />
          <Toggle
            checked={settings.maintenanceMode}
            onChange={(v) => setSettings({ ...settings, maintenanceMode: v })}
            label="Modalità manutenzione"
            description="Blocca l'accesso alla piattaforma per manutenzione"
          />
        </CardContent>
      </Card>

      {/* Plans */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2"><Key className="h-4 w-4 text-primary" /> Piani e abbonamenti</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Toggle
            checked={settings.freeTrial}
            onChange={(v) => setSettings({ ...settings, freeTrial: v })}
            label="Periodo di prova gratuito"
            description="Consenti l'accesso Pro gratuito per un periodo limitato"
          />
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Durata prova gratuita (giorni)</Label>
              <Input type="number" value={settings.freeTrialDays} onChange={(e) => setSettings({ ...settings, freeTrialDays: parseInt(e.target.value) || 0 })} />
            </div>
            <div className="space-y-2">
              <Label>Corsi max (piano Free)</Label>
              <Input type="number" value={settings.maxCoursesFreePlan} onChange={(e) => setSettings({ ...settings, maxCoursesFreePlan: parseInt(e.target.value) || 0 })} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2"><Bell className="h-4 w-4 text-primary" /> Preferenze notifiche</CardTitle>
        </CardHeader>
        <CardContent className="divide-y divide-border">
          <Toggle
            checked={settings.notifications.email}
            onChange={(value) => setNotificationPreference("email", value, "Notifiche email")}
            label="Notifiche email"
            description="Ricevi aggiornamenti importanti via email"
          />
          <Toggle
            checked={settings.notifications.push}
            onChange={(value) => setNotificationPreference("push", value, "Notifiche push")}
            label="Notifiche push"
            description="Ricevi notifiche nel browser"
          />
          <Toggle
            checked={settings.notifications.streak}
            onChange={(value) => setNotificationPreference("streak", value, "Promemoria streak")}
            label="Promemoria streak"
            description="Ricevi un promemoria giornaliero per mantenere la streak"
          />
          <Toggle
            checked={settings.notifications.newCourses}
            onChange={(value) => setNotificationPreference("newCourses", value, "Nuovi corsi")}
            label="Nuovi corsi"
            description="Ricevi notifica quando vengono pubblicati nuovi corsi"
          />
          <Toggle
            checked={settings.notifications.weekly}
            onChange={(value) => setNotificationPreference("weekly", value, "Report settimanale")}
            label="Report settimanale"
            description="Ricevi un riepilogo settimanale dei tuoi progressi"
          />
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button variant="gradient" className="gap-2">
          <Save className="h-4 w-4" /> Salva impostazioni
        </Button>
      </div>
    </div>
  );
}
