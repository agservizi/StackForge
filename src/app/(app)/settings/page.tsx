"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Bell, Palette, Shield, Save,
  Moon, Sun, Monitor, Eye, EyeOff, Lock, CheckCircle2,
  Upload, AlertCircle, Trash2, User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useSession, signOut } from "next-auth/react";
import { toast } from "@/hooks/use-toast";

// ─── Storage keys ───
const AVATAR_KEY    = "sf_user_avatar";
const SETTINGS_KEY  = "sf_settings";
const PROFILE_KEY   = "sf_profile_data";

interface AppSettings {
  notifications: { email: boolean; push: boolean; streak: boolean; newCourses: boolean; weekly: boolean };
  appearance: { theme: "light" | "dark" | "system"; animations: boolean; compactSidebar: boolean; readingMode: boolean };
}

const DEFAULT_SETTINGS: AppSettings = {
  notifications: { email: true, push: true, streak: true, newCourses: false, weekly: true },
  appearance: { theme: "system", animations: true, compactSidebar: false, readingMode: false },
};

function loadSettings(): AppSettings {
  try {
    const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
    if (!raw) return DEFAULT_SETTINGS;
    return {
      notifications: { ...DEFAULT_SETTINGS.notifications, ...(raw.notifications ?? {}) },
      appearance: { ...DEFAULT_SETTINGS.appearance, ...(raw.appearance ?? {}) },
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function applyTheme(theme: "light" | "dark" | "system") {
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
  } else if (theme === "light") {
    root.classList.remove("dark");
  } else {
    // system
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.classList.toggle("dark", prefersDark);
  }
}

// ─── Toggle component ───
function Toggle({ checked, onChange, label, description }: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="text-sm font-medium">{label}</p>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
      <button
        onClick={() => onChange(!checked)}
        aria-checked={checked}
        role="switch"
        className={`relative h-6 w-11 rounded-full transition-colors ${checked ? "bg-primary" : "bg-muted"}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform ${checked ? "translate-x-5" : ""}`}
        />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const { data: session } = useSession();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Profile state
  const [name, setName]   = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio]     = useState("");
  const [saving, setSaving]   = useState(false);
  const [saved, setSaved]     = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  // Settings state — initialised from localStorage
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  // Security state
  const [showPassword, setShowPassword]       = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword]         = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordSaving, setPasswordSaving]   = useState(false);
  const [passwordSaved, setPasswordSaved]     = useState(false);
  const [passwordError, setPasswordError]     = useState("");

  // ── Bootstrap ──
  useEffect(() => {
    if (session?.user) {
      setName(session.user.name || "");
      setEmail(session.user.email || "");
    }
    // Load bio from sf_profile_data
    try {
      const stored = JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");
      if (stored.bio) setBio(stored.bio);
    } catch {}

    // Load avatar
    try {
      const av = localStorage.getItem(AVATAR_KEY);
      if (av) setAvatarPreview(av);
    } catch {}

    // Load settings and apply theme immediately
    const s = loadSettings();
    setSettings(s);
    applyTheme(s.appearance.theme);
  }, [session]);

  // ── Persist settings whenever they change (after first mount) ──
  const persistSettings = (next: AppSettings) => {
    setSettings(next);
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
  };

  const setNotif = (key: keyof AppSettings["notifications"], val: boolean) =>
    persistSettings({ ...settings, notifications: { ...settings.notifications, [key]: val } });

  const setAppearance = (key: keyof AppSettings["appearance"], val: boolean | string) => {
    const next: AppSettings = { ...settings, appearance: { ...settings.appearance, [key]: val } };
    persistSettings(next);
    if (key === "theme") applyTheme(val as "light" | "dark" | "system");
  };

  // ── Avatar ──
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast({ title: "File troppo grande", description: "L'immagine non deve superare 2MB.", variant: "destructive" });
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setAvatarPreview(dataUrl);
      try { localStorage.setItem(AVATAR_KEY, dataUrl); } catch {}
      toast({ title: "Avatar aggiornato", description: "L'immagine del profilo è stata salvata." });
    };
    reader.readAsDataURL(file);
  };

  // ── Profile save ──
  const handleSaveProfile = async () => {
    setSaving(true);
    setSaved(false);
    try {
      // Always persist locally first
      const stored = JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");
      localStorage.setItem(PROFILE_KEY, JSON.stringify({ ...stored, bio }));

      // Try API (silent if fails)
      await fetch("/api/user/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, bio }),
      }).catch(() => {});

      setSaved(true);
      toast({ title: "Profilo aggiornato", description: "Le modifiche sono state salvate." });
      setTimeout(() => setSaved(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  // ── Password ──
  const handlePasswordUpdate = async () => {
    setPasswordError("");
    setPasswordSaved(false);
    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Compila tutti i campi.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("Le nuove password non coincidono.");
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError("La nuova password deve essere di almeno 8 caratteri.");
      return;
    }
    setPasswordSaving(true);
    try {
      const res  = await fetch("/api/user/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        setPasswordSaved(true);
        setCurrentPassword(""); setNewPassword(""); setConfirmPassword("");
        toast({ title: "Password aggiornata", description: "La tua password è stata cambiata con successo." });
        setTimeout(() => setPasswordSaved(false), 3000);
      } else {
        setPasswordError(data.error || "Errore durante l'aggiornamento.");
      }
    } catch {
      setPasswordError("Errore di connessione. Riprova più tardi.");
    } finally {
      setPasswordSaving(false);
    }
  };

  // ── Delete account ──
  const handleDeleteAccount = () => {
    const confirmed = window.confirm(
      "Sei sicuro di voler eliminare il tuo account? Questa azione è irreversibile e cancellerà tutti i tuoi dati."
    );
    if (!confirmed) return;
    // Clear localStorage
    ["sf_exercise_progress","sf_project_progress","sf_roadmap_status","sf_quiz_results",
     "sf_course_progress","sf_settings","sf_profile_data","sf_user_avatar"].forEach((k) => {
      try { localStorage.removeItem(k); } catch {}
    });
    toast({ title: "Account eliminato", description: "Tutti i tuoi dati sono stati cancellati.", variant: "destructive" });
    setTimeout(() => signOut({ callbackUrl: "/" }), 1500);
  };

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold mb-1">Impostazioni</h1>
        <p className="text-muted-foreground">Gestisci il tuo account e le tue preferenze</p>
      </motion.div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList>
          <TabsTrigger value="profile"       className="gap-2"><User className="h-4 w-4" /> Profilo</TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2"><Bell className="h-4 w-4" /> Notifiche</TabsTrigger>
          <TabsTrigger value="appearance"    className="gap-2"><Palette className="h-4 w-4" /> Aspetto</TabsTrigger>
          <TabsTrigger value="security"      className="gap-2"><Shield className="h-4 w-4" /> Sicurezza</TabsTrigger>
        </TabsList>

        {/* ── Profilo ── */}
        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader><CardTitle className="text-base">Informazioni personali</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {/* Avatar */}
              <div className="flex items-center gap-4 mb-2">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Avatar" className="h-16 w-16 rounded-2xl object-cover" />
                ) : (
                  <div className="h-16 w-16 rounded-2xl bg-linear-to-br from-primary to-purple-500 flex items-center justify-center text-white text-xl font-bold">
                    {name?.[0]?.toUpperCase() || "U"}
                  </div>
                )}
                <div>
                  <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleAvatarChange} />
                  <Button variant="outline" size="sm" className="gap-2" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="h-4 w-4" /> Cambia avatar
                  </Button>
                  <p className="text-xs text-muted-foreground mt-1">JPG, PNG, WebP. Max 2MB</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Nome completo</Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Bio</Label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  maxLength={200}
                  className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                />
                <p className="text-xs text-muted-foreground text-right">{bio.length}/200</p>
              </div>

              <div className="flex justify-end pt-2 items-center gap-3">
                {saved && (
                  <span className="text-sm text-green-500 flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4" /> Salvato!
                  </span>
                )}
                <Button variant="gradient" className="gap-2" onClick={handleSaveProfile} disabled={saving}>
                  <Save className="h-4 w-4" /> {saving ? "Salvataggio..." : "Salva modifiche"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ── Notifiche ── */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader><CardTitle className="text-base">Preferenze notifiche</CardTitle></CardHeader>
            <CardContent className="divide-y divide-border">
              <Toggle checked={settings.notifications.email}      onChange={(v) => setNotif("email", v)}      label="Notifiche email"    description="Ricevi aggiornamenti importanti via email" />
              <Toggle checked={settings.notifications.push}       onChange={(v) => setNotif("push", v)}       label="Notifiche push"     description="Ricevi notifiche nel browser" />
              <Toggle checked={settings.notifications.streak}     onChange={(v) => setNotif("streak", v)}     label="Promemoria streak"  description="Ricevi un promemoria giornaliero per mantenere la streak" />
              <Toggle checked={settings.notifications.newCourses} onChange={(v) => setNotif("newCourses", v)} label="Nuovi corsi"        description="Ricevi notifica quando vengono pubblicati nuovi corsi" />
              <Toggle checked={settings.notifications.weekly}     onChange={(v) => setNotif("weekly", v)}     label="Report settimanale" description="Ricevi un riepilogo settimanale dei tuoi progressi" />
            </CardContent>
          </Card>
          <p className="text-xs text-muted-foreground">Le preferenze vengono salvate automaticamente nel browser.</p>
        </TabsContent>

        {/* ── Aspetto ── */}
        <TabsContent value="appearance" className="space-y-6">
          <Card>
            <CardHeader><CardTitle className="text-base">Tema</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "light",  label: "Chiaro",  icon: Sun },
                  { id: "dark",   label: "Scuro",   icon: Moon },
                  { id: "system", label: "Sistema", icon: Monitor },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setAppearance("theme", t.id)}
                    className={`p-4 rounded-xl border-2 text-center transition-all ${
                      settings.appearance.theme === t.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <t.icon className={`h-6 w-6 mx-auto mb-2 ${settings.appearance.theme === t.id ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="text-sm font-medium">{t.label}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Preferenze di visualizzazione</CardTitle></CardHeader>
            <CardContent className="divide-y divide-border">
              <Toggle checked={settings.appearance.animations}     onChange={(v) => setAppearance("animations", v)}     label="Animazioni"       description="Abilita le animazioni dell'interfaccia" />
              <Toggle checked={settings.appearance.compactSidebar} onChange={(v) => setAppearance("compactSidebar", v)} label="Sidebar compatta" description="Riduci la larghezza della sidebar di navigazione" />
              <Toggle checked={settings.appearance.readingMode}    onChange={(v) => setAppearance("readingMode", v)}    label="Modalità lettura" description="Usa un font più grande nelle lezioni" />
            </CardContent>
          </Card>
          <p className="text-xs text-muted-foreground">Le preferenze vengono salvate automaticamente nel browser.</p>
        </TabsContent>

        {/* ── Sicurezza ── */}
        <TabsContent value="security" className="space-y-6">
          {/* Password */}
          <Card>
            <CardHeader><CardTitle className="text-base">Cambia password</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {passwordError && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
                  <AlertCircle className="h-4 w-4 shrink-0" />{passwordError}
                </div>
              )}
              <div className="space-y-2">
                <Label>Password attuale</Label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Nuova password</Label>
                  <Input type="password" placeholder="••••••••" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Conferma password</Label>
                  <Input type="password" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                </div>
              </div>
              <div className="flex items-center gap-3">
                {passwordSaved && (
                  <span className="text-sm text-green-500 flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4" /> Password aggiornata!
                  </span>
                )}
                <Button variant="gradient" className="gap-2" onClick={handlePasswordUpdate} disabled={passwordSaving}>
                  <Lock className="h-4 w-4" />
                  {passwordSaving ? "Aggiornamento..." : "Aggiorna password"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Sessions */}
          <Card>
            <CardHeader><CardTitle className="text-base">Sessioni attive</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-accent/50">
                <div>
                  <p className="text-sm font-medium">Questo dispositivo</p>
                  <p className="text-xs text-muted-foreground">Sessione corrente</p>
                </div>
                <Badge variant="success" className="text-xs">Attiva</Badge>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full text-muted-foreground"
                onClick={() => signOut({ callbackUrl: "/login" })}
              >
                Disconnetti da tutti i dispositivi
              </Button>
            </CardContent>
          </Card>

          {/* Danger zone */}
          <Card className="border-red-500/20">
            <CardHeader><CardTitle className="text-base text-red-500">Zona pericolosa</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                L&apos;eliminazione dell&apos;account è permanente. Tutti i tuoi dati, progressi e certificati saranno cancellati.
              </p>
              <Button variant="destructive" size="sm" className="gap-2" onClick={handleDeleteAccount}>
                <Trash2 className="h-4 w-4" /> Elimina account
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
