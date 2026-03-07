import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { ScrollToTop } from "@/components/scroll-to-top";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cesar Briones",
  description: "Reflexiones de series y día a día",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
  try {
    const stored = localStorage.getItem('theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored === 'dark' || stored === 'light' ? stored : (systemDark ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
    document.documentElement.style.colorScheme = theme;
  } catch (_) {}
})();`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground font-sans`}
      >
        <div className="min-h-dvh">
          <header className="border-b border-black/5 bg-background dark:border-white/10">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6">
              <Link href="/" className="flex flex-col leading-tight">
                <span className="text-base font-semibold tracking-tight">
                  Cesar Briones
                </span>
                <span className="text-xs text-foreground/60">
                  "El futuro pertenece a aquellos que creen en la belleza de sus sueños"
                </span>
              </Link>

              <nav className="flex items-center gap-2 text-sm text-foreground/80">
                <Link
                  href="/#posts"
                  className="rounded-full px-3 py-1.5 hover:bg-black/5 hover:text-foreground dark:hover:bg-white/10"
                >
                  Posts
                </Link>
                <Link
                  href="/#sobre"
                  className="rounded-full px-3 py-1.5 hover:bg-black/5 hover:text-foreground dark:hover:bg-white/10"
                >
                  Sobre mí
                </Link>
                <Link
                  href="/#contacto"
                  className="rounded-full px-3 py-1.5 hover:bg-black/5 hover:text-foreground dark:hover:bg-white/10"
                >
                  Contacto
                </Link>
                <div className="ml-2">
                  <ThemeToggle />
                </div>
              </nav>
            </div>
          </header>

          <main className="mx-auto w-full max-w-6xl px-4 py-16">
            {children}
          </main>

          <footer className="border-t border-black/5 py-10 text-sm text-foreground/70 dark:border-white/10">
            <div className="mx-auto max-w-6xl px-4">
              © {new Date().getFullYear()} Cesar Briones
            </div>
          </footer>
          <ScrollToTop />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
