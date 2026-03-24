import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SessionProvider } from "@/components/providers/session-provider";
import { SearchDialog } from "@/components/layout/search-dialog";
import { Toaster } from "@/components/ui/toaster";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "StackForge — Diventa Full Stack Web Developer",
    template: "%s | StackForge",
  },
  description:
    "La piattaforma professionale per diventare Full Stack Web Developer. Impara HTML, CSS, JavaScript, PHP, Node.js e le tecnologie più richieste dal mercato.",
  keywords: [
    "full stack developer", "web development", "corsi programmazione", "react",
    "next.js", "javascript", "html", "css", "node.js", "php",
  ],
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "StackForge",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <SessionProvider>
          <ThemeProvider>
            <SearchDialog />
            {children}
            <Toaster />
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
