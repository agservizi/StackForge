"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Brain, Search, Plus, Edit3, Trash2, Eye, Users,
  CheckCircle2, Clock, BarChart3,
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

const ADMIN_QUIZZES = [
  { id: "1", title: "Fondamenti HTML", technology: "HTML", questions: 10, attempts: 1240, avgScore: 82, status: "Attivo" },
  { id: "2", title: "CSS Avanzato", technology: "CSS", questions: 12, attempts: 856, avgScore: 68, status: "Attivo" },
  { id: "3", title: "JavaScript Core", technology: "JavaScript", questions: 15, attempts: 1520, avgScore: 71, status: "Attivo" },
  { id: "4", title: "TypeScript Mastery", technology: "TypeScript", questions: 12, attempts: 412, avgScore: 65, status: "Attivo" },
  { id: "5", title: "React Hooks & Patterns", technology: "React", questions: 15, attempts: 890, avgScore: 73, status: "Attivo" },
  { id: "6", title: "Next.js App Router", technology: "Next.js", questions: 10, attempts: 320, avgScore: 60, status: "Attivo" },
  { id: "7", title: "Node.js Fundamentals", technology: "Node.js", questions: 12, attempts: 0, avgScore: 0, status: "Bozza" },
  { id: "8", title: "SQL & PostgreSQL", technology: "PostgreSQL", questions: 8, attempts: 0, avgScore: 0, status: "Bozza" },
];

const STORAGE_KEY = "sf_admin_quizzes";

export default function AdminQuizzesPage() {
  const [quizzes, setQuizzes] = useState(ADMIN_QUIZZES);
  const [search, setSearch] = useState("");
  const [selectedQuiz, setSelectedQuiz] = useState<(typeof ADMIN_QUIZZES)[number] | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [draft, setDraft] = useState({ id: "", title: "", technology: "JavaScript", questions: 10, status: "Bozza" });

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setQuizzes(JSON.parse(stored));
    } catch {
      // ignore invalid local data
    }
  }, []);

  const persistQuizzes = (nextQuizzes: typeof ADMIN_QUIZZES) => {
    setQuizzes(nextQuizzes);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextQuizzes));
  };

  const filtered = quizzes.filter((q) =>
    q.title.toLowerCase().includes(search.toLowerCase()) ||
    q.technology.toLowerCase().includes(search.toLowerCase())
  );

  const openNewQuiz = () => {
    setDraft({ id: "", title: "", technology: "JavaScript", questions: 10, status: "Bozza" });
    setEditorOpen(true);
  };

  const openEditQuiz = (quiz: (typeof ADMIN_QUIZZES)[number]) => {
    setDraft({ id: quiz.id, title: quiz.title, technology: quiz.technology, questions: quiz.questions, status: quiz.status });
    setEditorOpen(true);
  };

  const saveQuiz = () => {
    if (!draft.title) {
      toast({ title: "Titolo mancante", description: "Inserisci il titolo del quiz.", variant: "destructive" });
      return;
    }
    if (draft.id) {
      persistQuizzes(quizzes.map((quiz) => quiz.id === draft.id ? { ...quiz, ...draft } : quiz));
      toast({ title: "Quiz aggiornato", description: draft.title });
    } else {
      persistQuizzes([
        {
          id: String(Date.now()),
          title: draft.title,
          technology: draft.technology,
          questions: draft.questions,
          attempts: 0,
          avgScore: 0,
          status: draft.status,
        },
        ...quizzes,
      ]);
      toast({ title: "Quiz creato", description: draft.title });
    }
    setEditorOpen(false);
  };

  const deleteQuiz = (quizId: string) => {
    persistQuizzes(quizzes.filter((quiz) => quiz.id !== quizId));
    toast({ title: "Quiz eliminato", description: "Il quiz e stato rimosso dall'elenco locale." });
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-1">Gestione Quiz</h1>
          <p className="text-sm text-muted-foreground">{quizzes.length} quiz totali</p>
        </div>
        <Button variant="gradient" className="gap-2" onClick={openNewQuiz}>
          <Plus className="h-4 w-4" /> Nuovo quiz
        </Button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Quiz attivi", value: quizzes.filter((q) => q.status === "Attivo").length, icon: Brain },
          { label: "Tentativi totali", value: quizzes.reduce((s, q) => s + q.attempts, 0).toLocaleString(), icon: Users },
          { label: "Domande totali", value: quizzes.reduce((s, q) => s + q.questions, 0), icon: CheckCircle2 },
          { label: "Score medio", value: Math.round(quizzes.filter((q) => q.avgScore > 0).reduce((s, q) => s + q.avgScore, 0) / quizzes.filter((q) => q.avgScore > 0).length || 0) + "%", icon: BarChart3 },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4 flex items-center gap-3">
              <stat.icon className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Cerca quiz..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 font-medium text-muted-foreground">Quiz</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Tecnologia</th>
                  <th className="text-center p-4 font-medium text-muted-foreground">Domande</th>
                  <th className="text-center p-4 font-medium text-muted-foreground">Tentativi</th>
                  <th className="text-center p-4 font-medium text-muted-foreground">Score medio</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Stato</th>
                  <th className="text-right p-4 font-medium text-muted-foreground">Azioni</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((quiz) => (
                  <tr key={quiz.id} className="border-b border-border/50 last:border-0 hover:bg-accent/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Brain className="h-4 w-4 text-primary" />
                        </div>
                        <span className="font-medium">{quiz.title}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant="outline" className="text-xs">{quiz.technology}</Badge>
                    </td>
                    <td className="p-4 text-center">{quiz.questions}</td>
                    <td className="p-4 text-center">{quiz.attempts > 0 ? quiz.attempts.toLocaleString() : "-"}</td>
                    <td className="p-4 text-center">
                      {quiz.avgScore > 0 ? (
                        <span className={quiz.avgScore >= 70 ? "text-green-500 font-medium" : "text-yellow-500 font-medium"}>
                          {quiz.avgScore}%
                        </span>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="p-4">
                      <Badge variant={quiz.status === "Attivo" ? "success" : "outline"} className="text-xs">
                        {quiz.status}
                      </Badge>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => setSelectedQuiz(quiz)}><Eye className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => openEditQuiz(quiz)}><Edit3 className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-500 hover:text-red-600" onClick={() => deleteQuiz(quiz.id)}><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={editorOpen} onOpenChange={setEditorOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{draft.id ? "Modifica quiz" : "Nuovo quiz"}</DialogTitle>
            <DialogDescription>Aggiorna i campi essenziali del quiz in locale.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="quiz-title">Titolo</Label>
              <Input id="quiz-title" value={draft.title} onChange={(e) => setDraft((prev) => ({ ...prev, title: e.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="quiz-tech">Tecnologia</Label>
                <Input id="quiz-tech" value={draft.technology} onChange={(e) => setDraft((prev) => ({ ...prev, technology: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="quiz-questions">Domande</Label>
                <Input id="quiz-questions" type="number" min={1} value={draft.questions} onChange={(e) => setDraft((prev) => ({ ...prev, questions: Number(e.target.value) || 1 }))} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="quiz-status">Stato</Label>
              <select id="quiz-status" value={draft.status} onChange={(e) => setDraft((prev) => ({ ...prev, status: e.target.value }))} className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm">
                <option value="Attivo">Attivo</option>
                <option value="Bozza">Bozza</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditorOpen(false)}>Annulla</Button>
            <Button onClick={saveQuiz}>Salva</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(selectedQuiz)} onOpenChange={(open) => !open && setSelectedQuiz(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedQuiz?.title}</DialogTitle>
            <DialogDescription>{selectedQuiz?.technology}</DialogDescription>
          </DialogHeader>
          {selectedQuiz && (
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-muted-foreground">Domande</span><p className="font-medium">{selectedQuiz.questions}</p></div>
              <div><span className="text-muted-foreground">Tentativi</span><p className="font-medium">{selectedQuiz.attempts}</p></div>
              <div><span className="text-muted-foreground">Score medio</span><p className="font-medium">{selectedQuiz.avgScore || 0}%</p></div>
              <div><span className="text-muted-foreground">Stato</span><p className="font-medium">{selectedQuiz.status}</p></div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
