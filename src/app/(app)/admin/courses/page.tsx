"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen, Search, Plus, MoreHorizontal, Edit3, Trash2, Eye,
  Users, Clock, Star, ArrowUpDown, Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

const ADMIN_COURSES = [
  { id: "1", title: "JavaScript Completo", author: "Marco Rossi", status: "Pubblicato", students: 842, lessons: 45, rating: 4.8, level: "Principiante", updated: "2 giorni fa" },
  { id: "2", title: "React da Zero a Pro", author: "Sara Neri", status: "Pubblicato", students: 654, lessons: 38, rating: 4.9, level: "Intermedio", updated: "1 settimana fa" },
  { id: "3", title: "TypeScript Essentials", author: "Luigi Verdi", status: "Pubblicato", students: 521, lessons: 28, rating: 4.7, level: "Intermedio", updated: "3 giorni fa" },
  { id: "4", title: "Next.js Full Stack", author: "Marco Rossi", status: "Pubblicato", students: 398, lessons: 52, rating: 4.8, level: "Avanzato", updated: "5 giorni fa" },
  { id: "5", title: "CSS Moderno", author: "Elena Costa", status: "Pubblicato", students: 312, lessons: 32, rating: 4.6, level: "Principiante", updated: "1 giorno fa" },
  { id: "6", title: "Docker per Developers", author: "Giovanni Russo", status: "Bozza", students: 0, lessons: 12, rating: 0, level: "Avanzato", updated: "6 ore fa" },
  { id: "7", title: "Git & GitHub Masterclass", author: "Anna Bianchi", status: "In revisione", students: 0, lessons: 20, rating: 0, level: "Principiante", updated: "1 giorno fa" },
  { id: "8", title: "Node.js Backend", author: "Luigi Verdi", status: "Bozza", students: 0, lessons: 8, rating: 0, level: "Intermedio", updated: "3 giorni fa" },
];

const statusColors = {
  "Pubblicato": "success" as const,
  "Bozza": "outline" as const,
  "In revisione": "warning" as const,
};

const STORAGE_KEY = "sf_admin_courses";

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState(ADMIN_COURSES);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tutti");
  const [selectedCourse, setSelectedCourse] = useState<(typeof ADMIN_COURSES)[number] | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [draft, setDraft] = useState({ id: "", title: "", author: "", status: "Bozza", level: "Principiante" });

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setCourses(JSON.parse(stored));
    } catch {
      // ignore invalid local data
    }
  }, []);

  const persistCourses = (nextCourses: typeof ADMIN_COURSES) => {
    setCourses(nextCourses);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCourses));
  };

  const statuses = ["Tutti", "Pubblicato", "Bozza", "In revisione"];

  const filtered = courses.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.author.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "Tutti" || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const openNewCourse = () => {
    setDraft({ id: "", title: "", author: "", status: "Bozza", level: "Principiante" });
    setEditorOpen(true);
  };

  const openEditCourse = (course: (typeof ADMIN_COURSES)[number]) => {
    setDraft({ id: course.id, title: course.title, author: course.author, status: course.status, level: course.level });
    setEditorOpen(true);
  };

  const saveCourse = () => {
    if (!draft.title || !draft.author) {
      toast({ title: "Dati mancanti", description: "Titolo e autore sono obbligatori.", variant: "destructive" });
      return;
    }
    if (draft.id) {
      const nextCourses = courses.map((course) => course.id === draft.id ? { ...course, ...draft } : course);
      persistCourses(nextCourses);
      toast({ title: "Corso aggiornato", description: draft.title });
    } else {
      const nextCourse = {
        id: String(Date.now()),
        title: draft.title,
        author: draft.author,
        status: draft.status,
        students: 0,
        lessons: 0,
        rating: 0,
        level: draft.level,
        updated: "Ora",
      };
      persistCourses([nextCourse, ...courses]);
      toast({ title: "Corso creato", description: draft.title });
    }
    setEditorOpen(false);
  };

  const deleteCourse = (courseId: string) => {
    persistCourses(courses.filter((course) => course.id !== courseId));
    toast({ title: "Corso rimosso", description: "Il corso e stato eliminato dall'elenco locale." });
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-1">Gestione Corsi</h1>
          <p className="text-sm text-muted-foreground">{courses.length} corsi totali</p>
        </div>
        <Button variant="gradient" className="gap-2" onClick={openNewCourse}>
          <Plus className="h-4 w-4" /> Nuovo corso
        </Button>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cerca corsi o autori..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                statusFilter === s ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary/50"
              }`}
            >
              {s}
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
                  <th className="text-left p-4 font-medium text-muted-foreground">Corso</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Autore</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Stato</th>
                  <th className="text-center p-4 font-medium text-muted-foreground">Studenti</th>
                  <th className="text-center p-4 font-medium text-muted-foreground">Lezioni</th>
                  <th className="text-center p-4 font-medium text-muted-foreground">Rating</th>
                  <th className="text-right p-4 font-medium text-muted-foreground">Azioni</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((course) => (
                  <tr key={course.id} className="border-b border-border/50 last:border-0 hover:bg-accent/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <BookOpen className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{course.title}</p>
                          <p className="text-xs text-muted-foreground">{course.level} · Aggiornato {course.updated}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-muted-foreground">{course.author}</td>
                    <td className="p-4">
                      <Badge variant={statusColors[course.status as keyof typeof statusColors]} className="text-xs">
                        {course.status}
                      </Badge>
                    </td>
                    <td className="p-4 text-center">{course.students > 0 ? course.students.toLocaleString() : "-"}</td>
                    <td className="p-4 text-center">{course.lessons}</td>
                    <td className="p-4 text-center">
                      {course.rating > 0 ? (
                        <span className="flex items-center justify-center gap-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" /> {course.rating}
                        </span>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => setSelectedCourse(course)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => openEditCourse(course)}>
                          <Edit3 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-500 hover:text-red-600" onClick={() => deleteCourse(course.id)}>
                          <Trash2 className="h-4 w-4" />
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

      <Dialog open={editorOpen} onOpenChange={setEditorOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{draft.id ? "Modifica corso" : "Nuovo corso"}</DialogTitle>
            <DialogDescription>Gestisci i metadati principali del corso in locale.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="course-title">Titolo</Label>
              <Input id="course-title" value={draft.title} onChange={(e) => setDraft((prev) => ({ ...prev, title: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="course-author">Autore</Label>
              <Input id="course-author" value={draft.author} onChange={(e) => setDraft((prev) => ({ ...prev, author: e.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="course-status">Stato</Label>
                <select id="course-status" value={draft.status} onChange={(e) => setDraft((prev) => ({ ...prev, status: e.target.value }))} className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm">
                  <option value="Pubblicato">Pubblicato</option>
                  <option value="Bozza">Bozza</option>
                  <option value="In revisione">In revisione</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="course-level">Livello</Label>
                <select id="course-level" value={draft.level} onChange={(e) => setDraft((prev) => ({ ...prev, level: e.target.value }))} className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm">
                  <option value="Principiante">Principiante</option>
                  <option value="Intermedio">Intermedio</option>
                  <option value="Avanzato">Avanzato</option>
                </select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditorOpen(false)}>Annulla</Button>
            <Button onClick={saveCourse}>Salva</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(selectedCourse)} onOpenChange={(open) => !open && setSelectedCourse(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedCourse?.title}</DialogTitle>
            <DialogDescription>{selectedCourse?.author}</DialogDescription>
          </DialogHeader>
          {selectedCourse && (
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-muted-foreground">Stato</span><p className="font-medium">{selectedCourse.status}</p></div>
              <div><span className="text-muted-foreground">Livello</span><p className="font-medium">{selectedCourse.level}</p></div>
              <div><span className="text-muted-foreground">Studenti</span><p className="font-medium">{selectedCourse.students}</p></div>
              <div><span className="text-muted-foreground">Lezioni</span><p className="font-medium">{selectedCourse.lessons}</p></div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
