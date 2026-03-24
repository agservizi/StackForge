"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Users, Search, MoreHorizontal, Shield, Ban, Mail,
  ArrowUpDown, Filter, UserPlus, Crown, Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

const ADMIN_USERS = [
  { id: "1", name: "Marco Rossi", email: "marco@example.com", role: "Admin", plan: "Pro", xp: 2840, courses: 7, joined: "Mar 2024", status: "Attivo", streak: 12 },
  { id: "2", name: "Anna Bianchi", email: "anna@example.com", role: "Student", plan: "Pro", xp: 4120, courses: 5, joined: "Gen 2024", status: "Attivo", streak: 23 },
  { id: "3", name: "Luigi Verdi", email: "luigi@example.com", role: "Student", plan: "Free", xp: 980, courses: 2, joined: "Mag 2024", status: "Attivo", streak: 3 },
  { id: "4", name: "Sara Neri", email: "sara@example.com", role: "Student", plan: "Pro", xp: 3560, courses: 6, joined: "Feb 2024", status: "Attivo", streak: 18 },
  { id: "5", name: "Giovanni Russo", email: "gio@example.com", role: "Student", plan: "Free", xp: 420, courses: 1, joined: "Giu 2024", status: "Attivo", streak: 1 },
  { id: "6", name: "Elena Costa", email: "elena@example.com", role: "Student", plan: "Pro", xp: 5200, courses: 8, joined: "Dic 2023", status: "Attivo", streak: 45 },
  { id: "7", name: "Paolo Ferraro", email: "paolo@example.com", role: "Student", plan: "Free", xp: 150, courses: 1, joined: "Lug 2024", status: "Inattivo", streak: 0 },
  { id: "8", name: "Chiara Monti", email: "chiara@example.com", role: "Student", plan: "Pro", xp: 1850, courses: 4, joined: "Apr 2024", status: "Attivo", streak: 7 },
  { id: "9", name: "Roberto Fabbri", email: "roberto@example.com", role: "Student", plan: "Free", xp: 60, courses: 0, joined: "Lug 2024", status: "Sospeso", streak: 0 },
  { id: "10", name: "Giulia Moretti", email: "giulia@example.com", role: "Student", plan: "Pro", xp: 3100, courses: 5, joined: "Mar 2024", status: "Attivo", streak: 15 },
];

const statusColors = {
  "Attivo": "success" as const,
  "Inattivo": "outline" as const,
  "Sospeso": "destructive" as const,
};

const STORAGE_KEY = "sf_admin_users";

export default function AdminUsersPage() {
  const [users, setUsers] = useState(ADMIN_USERS);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("Tutti");
  const [planFilter, setPlanFilter] = useState("Tutti");
  const [selectedUser, setSelectedUser] = useState<(typeof ADMIN_USERS)[number] | null>(null);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteForm, setInviteForm] = useState({ name: "", email: "", plan: "Free" });

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setUsers(JSON.parse(stored));
    } catch {
      // ignore invalid local data
    }
  }, []);

  const persistUsers = (nextUsers: typeof ADMIN_USERS) => {
    setUsers(nextUsers);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUsers));
  };

  const filtered = users.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "Tutti" || u.role === roleFilter;
    const matchPlan = planFilter === "Tutti" || u.plan === planFilter;
    return matchSearch && matchRole && matchPlan;
  });

  const handleInvite = () => {
    if (!inviteForm.name || !inviteForm.email) {
      toast({ title: "Dati mancanti", description: "Inserisci nome ed email per invitare un nuovo utente.", variant: "destructive" });
      return;
    }
    const nextUsers = [
      {
        id: String(Date.now()),
        name: inviteForm.name,
        email: inviteForm.email,
        role: "Student",
        plan: inviteForm.plan,
        xp: 0,
        courses: 0,
        joined: "Oggi",
        status: "Attivo",
        streak: 0,
      },
      ...users,
    ];
    persistUsers(nextUsers);
    setInviteForm({ name: "", email: "", plan: "Free" });
    setInviteOpen(false);
    toast({ title: "Invito creato", description: `Nuovo utente aggiunto: ${inviteForm.email}.` });
  };

  const toggleSuspend = (userId: string) => {
    const nextUsers = users.map((user) => user.id === userId
      ? { ...user, status: user.status === "Sospeso" ? "Attivo" : "Sospeso" }
      : user);
    persistUsers(nextUsers);
  };

  const copyEmail = async (email: string) => {
    await navigator.clipboard.writeText(email);
    toast({ title: "Email copiata", description: email });
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-1">Gestione Utenti</h1>
          <p className="text-sm text-muted-foreground">{users.length} utenti registrati</p>
        </div>
        <Button variant="gradient" className="gap-2" onClick={() => setInviteOpen(true)}>
          <UserPlus className="h-4 w-4" /> Invita utente
        </Button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Totale", value: users.length, desc: "utenti" },
          { label: "Pro", value: users.filter((u) => u.plan === "Pro").length, desc: "abbonati" },
          { label: "Attivi", value: users.filter((u) => u.status === "Attivo").length, desc: "questo mese" },
          { label: "Media XP", value: Math.round(users.reduce((s, u) => s + u.xp, 0) / users.length || 0), desc: "per utente" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <p className="text-2xl font-bold">{stat.value.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">{stat.label} {stat.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cerca utenti..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          {["Tutti", "Admin", "Student"].map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                roleFilter === r ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary/50"
              }`}
            >
              {r}
            </button>
          ))}
          <div className="w-px bg-border" />
          {["Tutti", "Pro", "Free"].map((p) => (
            <button
              key={p}
              onClick={() => setPlanFilter(p)}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                planFilter === p ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary/50"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 font-medium text-muted-foreground">Utente</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Ruolo</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Piano</th>
                  <th className="text-center p-4 font-medium text-muted-foreground">XP</th>
                  <th className="text-center p-4 font-medium text-muted-foreground">Corsi</th>
                  <th className="text-center p-4 font-medium text-muted-foreground">Streak</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Stato</th>
                  <th className="text-right p-4 font-medium text-muted-foreground">Azioni</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user) => (
                  <tr key={user.id} className="border-b border-border/50 last:border-0 hover:bg-accent/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-linear-to-br from-primary to-purple-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                          {user.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="font-medium flex items-center gap-1.5">
                            {user.name}
                            {user.role === "Admin" && <Crown className="h-3 w-3 text-yellow-500" />}
                          </p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant={user.role === "Admin" ? "info" : "outline"} className="text-xs">{user.role}</Badge>
                    </td>
                    <td className="p-4">
                      <Badge variant={user.plan === "Pro" ? "info" : "outline"} className="text-xs">{user.plan}</Badge>
                    </td>
                    <td className="p-4 text-center font-medium">{user.xp.toLocaleString()}</td>
                    <td className="p-4 text-center">{user.courses}</td>
                    <td className="p-4 text-center">
                      {user.streak > 0 ? (
                        <span className="text-orange-500 font-medium">🔥 {user.streak}</span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </td>
                    <td className="p-4">
                      <Badge variant={statusColors[user.status as keyof typeof statusColors]} className="text-xs">
                        {user.status}
                      </Badge>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => setSelectedUser(user)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => copyEmail(user.email)}>
                          <Mail className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-500 hover:text-red-600" onClick={() => toggleSuspend(user.id)}>
                          <Ban className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invita utente</DialogTitle>
            <DialogDescription>Crea un nuovo utente demo nell'area amministrazione.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="invite-name">Nome</Label>
              <Input id="invite-name" value={inviteForm.name} onChange={(e) => setInviteForm((prev) => ({ ...prev, name: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="invite-email">Email</Label>
              <Input id="invite-email" type="email" value={inviteForm.email} onChange={(e) => setInviteForm((prev) => ({ ...prev, email: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="invite-plan">Piano</Label>
              <select id="invite-plan" value={inviteForm.plan} onChange={(e) => setInviteForm((prev) => ({ ...prev, plan: e.target.value }))} className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm">
                <option value="Free">Free</option>
                <option value="Pro">Pro</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setInviteOpen(false)}>Annulla</Button>
            <Button onClick={handleInvite}>Crea utente</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(selectedUser)} onOpenChange={(open) => !open && setSelectedUser(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedUser?.name}</DialogTitle>
            <DialogDescription>{selectedUser?.email}</DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-muted-foreground">Ruolo</span><p className="font-medium">{selectedUser.role}</p></div>
              <div><span className="text-muted-foreground">Piano</span><p className="font-medium">{selectedUser.plan}</p></div>
              <div><span className="text-muted-foreground">XP</span><p className="font-medium">{selectedUser.xp}</p></div>
              <div><span className="text-muted-foreground">Corsi</span><p className="font-medium">{selectedUser.courses}</p></div>
              <div><span className="text-muted-foreground">Stato</span><p className="font-medium">{selectedUser.status}</p></div>
              <div><span className="text-muted-foreground">Streak</span><p className="font-medium">{selectedUser.streak}</p></div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
