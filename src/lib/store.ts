import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserState {
  isAuthenticated: boolean;
  user: {
    id: string;
    name: string;
    email: string;
    image?: string;
    role: "STUDENT" | "ADMIN";
    level: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
    xp: number;
    streak: number;
  } | null;
  setUser: (user: UserState["user"]) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: "stackforge-user" }
  )
);

interface UIState {
  sidebarOpen: boolean;
  theme: "dark" | "light";
  searchOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setTheme: (theme: "dark" | "light") => void;
  toggleTheme: () => void;
  setSearchOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      theme: "dark",
      searchOpen: false,
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
      setSearchOpen: (open) => set({ searchOpen: open }),
    }),
    { name: "stackforge-ui" }
  )
);

interface ProgressState {
  courseProgress: Record<string, number>;
  completedLessons: string[];
  favoriteIds: string[];
  setCourseProgress: (courseId: string, progress: number) => void;
  completeLesson: (lessonId: string) => void;
  toggleFavorite: (id: string) => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      courseProgress: {},
      completedLessons: [],
      favoriteIds: [],
      setCourseProgress: (courseId, progress) =>
        set((state) => ({
          courseProgress: { ...state.courseProgress, [courseId]: progress },
        })),
      completeLesson: (lessonId) =>
        set((state) => ({
          completedLessons: state.completedLessons.includes(lessonId)
            ? state.completedLessons
            : [...state.completedLessons, lessonId],
        })),
      toggleFavorite: (id) =>
        set((state) => ({
          favoriteIds: state.favoriteIds.includes(id)
            ? state.favoriteIds.filter((fid) => fid !== id)
            : [...state.favoriteIds, id],
        })),
    }),
    { name: "stackforge-progress" }
  )
);
