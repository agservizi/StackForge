"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, BookOpen, Users, Brain, BarChart3, Settings, ArrowLeft,
} from "lucide-react";

const ADMIN_NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/courses", label: "Corsi", icon: BookOpen },
  { href: "/admin/users", label: "Utenti", icon: Users },
  { href: "/admin/quizzes", label: "Quiz", icon: Brain },
  { href: "/admin/analytics", label: "Analisi", icon: BarChart3 },
  { href: "/admin/settings", label: "Impostazioni", icon: Settings },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex-1 flex flex-col">
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-6">
          <Link href="/dashboard" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" /> Torna all&apos;app
          </Link>
          <div className="h-4 w-px bg-border" />
          <span className="text-sm font-bold text-primary">Admin Panel</span>
          <AdminNavLinks />
        </div>
      </div>
      {children}
    </div>
  );
}

function AdminNavLinks() {
  const pathname = usePathname();
  return (
    <nav className="flex items-center gap-1 ml-auto overflow-x-auto">
      {ADMIN_NAV.map((item) => {
        const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              isActive
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:text-foreground hover:bg-accent"
            }`}
          >
            <item.icon className="h-3.5 w-3.5" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
