import { Analytics } from "@vercel/analytics/next"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"
import type { Metadata, Viewport } from "next"
import "katex/dist/katex.min.css"
import "./globals.css"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { ThemeProvider } from "@/components/theme/theme-provider"
import { buildSearchIndex, COURSES } from "@/data"

export const metadata: Metadata = {
  title: {
    default: "What's the Point? | Ontario Grades 9–12 Math, in the Real World",
    template: "%s | What's the Point?",
  },
  description:
    "Answer “When will I ever use this?” before every Ontario math unit. Real-world hooks, careers, exam-style problems and hands-on interactives for MTH1W, MPM2D, MCR3U, MHF4U, MCV4U and MDM4U.",
}

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7f9" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d10" },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const searchIndex = buildSearchIndex()
  const courseTabs = COURSES.map((c) => ({ id: c.id, label: c.tabLabel, code: c.code }))
  return (
    // suppressHydrationWarning: next-themes sets the class on <html> before React hydrates.
    <html lang="en-CA" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-dvh font-sans antialiased">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <SiteHeader courses={courseTabs} searchIndex={searchIndex} />
          <main id="main">{children}</main>
          <SiteFooter />
        </ThemeProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
