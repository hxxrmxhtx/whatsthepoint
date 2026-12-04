import katex from "katex"
import { Fragment } from "react"
import { cn } from "@/lib/utils"

/**
 * Server-safe KaTeX rendering. Output inherits `currentColor`, so formulas
 * are readable in both light and dark themes automatically.
 */
function render(latex: string, displayMode: boolean) {
  return katex.renderToString(latex, {
    displayMode,
    throwOnError: false,
    strict: "ignore",
    output: "htmlAndMathml",
  })
}

export function Tex({ latex, block = false, className }: { latex: string; block?: boolean; className?: string }) {
  const Tag = block ? "div" : "span"
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: render(latex, block) }} />
}

/**
 * Prose with inline math. Inline math is wrapped in ⟦ … ⟧ (U+27E6 / U+27E7)
 * so ordinary dollar amounts like "$5.00" never get mistaken for LaTeX.
 * **double asterisks** produce bold emphasis.
 */
export function RichText({ text, className }: { text: string; className?: string }) {
  const parts = text.split(/(⟦[^⟧]+⟧|\*\*[^*]+\*\*|(?<![\w*])\*[A-Za-z][^*\n]*?[A-Za-z]\*(?![\w*]))/g)
  return (
    <span className={cn(className)}>
      {parts.map((p, i) => {
        if (p.startsWith("⟦") && p.endsWith("⟧")) {
          return <Tex key={i} latex={p.slice(1, -1)} />
        }
        if (p.startsWith("**") && p.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-foreground">
              {p.slice(2, -2)}
            </strong>
          )
        }
        if (/^\*[A-Za-z][^*]*[A-Za-z]\*$/.test(p)) {
          return <em key={i}>{p.slice(1, -1)}</em>
        }
        return <Fragment key={i}>{p}</Fragment>
      })}
    </span>
  )
}
