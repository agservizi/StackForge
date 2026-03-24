"use client";

import Link from "next/link";
import { Code2, Github, Twitter, Heart } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  piattaforma: [
    { label: "Corsi", href: "/learn/courses" },
    { label: "Roadmap", href: "/learn/roadmap" },
    { label: "Tecnologie", href: "/learn/technologies" },
    { label: "Esercizi", href: "/learn/exercises" },
    { label: "Progetti", href: "/learn/projects" },
  ],
  risorse: [
    { label: "Blog", href: "/blog" },
    { label: "Documentazione", href: "/docs" },
    { label: "Strumenti", href: "/tools" },
    { label: "Community", href: "/community" },
    { label: "FAQ", href: "/faq" },
  ],
  company: [
    { label: "Chi siamo", href: "/about" },
    { label: "Contatti", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Termini di Servizio", href: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t bg-card/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-purple-500">
                <Code2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">
                Stack<span className="text-primary">Forge</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4 max-w-xs">
              La piattaforma professionale per diventare Full Stack Web Developer.
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-sm mb-3">Piattaforma</h3>
            <ul className="space-y-2">
              {footerLinks.piattaforma.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-3">Risorse</h3>
            <ul className="space-y-2">
              {footerLinks.risorse.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-3">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col sm:flex-row items-center justify-between py-6 gap-2">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} StackForge. Tutti i diritti riservati.
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-red-500 fill-red-500" /> for developers
          </p>
        </div>
      </div>
    </footer>
  );
}
