"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Code2, Menu, X, Search, Sun, Moon, LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUIStore } from "@/lib/store";
import { useSession, signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const navLinks = [
  { label: "Corsi", href: "/learn/courses" },
  { label: "Roadmap", href: "/learn/roadmap" },
  { label: "Tecnologie", href: "/learn/technologies" },
  { label: "Esercizi", href: "/learn/exercises" },
  { label: "Progetti", href: "/learn/projects" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, setSearchOpen } = useUIStore();
  const { data: session } = useSession();
  const isAuthenticated = !!session?.user;
  const user = session?.user;
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLanding = pathname === "/";
  const isLearnRoute = pathname.startsWith("/learn/");
  const isMarketingShell = isLanding || isLearnRoute;
  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isMarketingShell
          ? "border-b border-white/10 bg-slate-950/45 shadow-[0_12px_40px_rgba(15,23,42,0.18)] backdrop-blur-2xl"
          : "border-b border-border bg-background/95 backdrop-blur-xl"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 shadow-[0_8px_30px_rgba(15,23,42,0.18)] backdrop-blur-md transition-transform group-hover:scale-105">
            <Code2 className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col leading-none">
            <span className={cn("text-xl font-bold tracking-tight", isMarketingShell ? "text-white" : "")}>
              Stack<span className="text-primary">Forge</span>
            </span>
            {isMarketingShell && (
              <span className="hidden text-[10px] uppercase tracking-[0.28em] text-cyan-200/80 sm:block">
                dev environment
              </span>
            )}
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className={cn(
          "hidden items-center gap-1 rounded-full border px-2 py-1 md:flex",
          isMarketingShell
            ? "border-white/10 bg-white/5 backdrop-blur-xl"
            : "border-border bg-background/70"
        )}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative rounded-full px-3 py-2 text-sm font-medium transition-colors",
                pathname.startsWith(link.href)
                  ? "text-primary"
                  : isMarketingShell
                  ? "text-slate-200/82 hover:bg-white/8 hover:text-white"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              {link.label}
              {pathname.startsWith(link.href) && (
                <motion.div
                  layoutId="navbar-indicator"
                  className={cn(
                    "absolute inset-x-2 bottom-1 h-8 rounded-full -z-10",
                    isMarketingShell
                      ? "border border-cyan-400/25 bg-cyan-400/10 shadow-[0_0_30px_rgba(34,211,238,0.16)]"
                      : "bg-primary/10"
                  )}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              {pathname.startsWith(link.href) && isLearnRoute ? (
                <motion.div
                  layoutId="learn-navbar-rail"
                  className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent"
                  transition={{ type: "spring", stiffness: 300, damping: 32 }}
                />
              ) : null}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSearchOpen(true)}
            className={cn("rounded-xl", isMarketingShell ? "text-slate-200 hover:bg-white/8 hover:text-white" : "text-muted-foreground")}
          >
            <Search className="h-4 w-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className={cn("rounded-xl", isMarketingShell ? "text-slate-200 hover:bg-white/8 hover:text-white" : "text-muted-foreground")}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" className={cn("gap-2 rounded-xl", isMarketingShell ? "text-white hover:bg-white/8" : "")}>
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary to-purple-500 text-xs font-bold text-white">
                    {user?.name?.[0] || "U"}
                  </div>
                  <span className="hidden sm:inline">{user?.name || "Dashboard"}</span>
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => signOut({ callbackUrl: "/" })}
                className={cn("rounded-xl", isMarketingShell ? "text-slate-200 hover:bg-white/8 hover:text-white" : "text-muted-foreground")}
                title="Esci"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost" size="sm" className={cn(isMarketingShell ? "rounded-xl text-slate-200 hover:bg-white/8 hover:text-white" : "")}>
                  Accedi
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="gradient" size="sm" className="hidden sm:flex">
                  Inizia Gratis
                </Button>
              </Link>
            </div>
          )}

          {/* Mobile menu */}
          <Button
            variant="ghost"
            size="icon"
            className={cn("md:hidden rounded-xl", isMarketingShell ? "text-slate-200 hover:bg-white/8 hover:text-white" : "")}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile Nav */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className={cn(
            "md:hidden border-t backdrop-blur-xl",
            isMarketingShell
              ? "border-white/10 bg-slate-950/80"
              : "bg-background/95"
          )}
        >
          <div className="flex flex-col p-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                  pathname.startsWith(link.href)
                    ? "bg-primary/10 text-primary"
                    : isMarketingShell
                    ? "text-slate-200 hover:bg-white/8 hover:text-white"
                    : "text-muted-foreground hover:bg-accent"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
}
