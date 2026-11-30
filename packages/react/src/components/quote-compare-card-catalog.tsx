"use client"

import * as React from "react"

import { cn } from "../lib/utils"

export interface CompareQuoteCatalog {
  id: string
  vendor: string
  rating: number
  amount: number
  includes: string
}

const DEFAULT_QUOTES: CompareQuoteCatalog[] = [
  { id: "q1", vendor: "Sparkline Services", rating: 4.8, amount: 5400, includes: "Parts + 30-day guarantee" },
  { id: "q2", vendor: "FixIt Pros", rating: 4.5, amount: 4900, includes: "Labour only" },
  { id: "q3", vendor: "HomeHero", rating: 4.9, amount: 6200, includes: "Parts + 90-day guarantee" },
]

const fmtIN = (n: number) => `Rs ${n.toLocaleString("en-IN")}`

/** Compare quotes from multiple pros side by side and pick one. */
export interface QuoteCompareCardPropsCatalog
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  quotes?: CompareQuoteCatalog[]
  defaultSelectedId?: string
  onSelect?: (id: string) => void
}

export const QuoteCompareCardCatalog = React.forwardRef<HTMLDivElement, QuoteCompareCardPropsCatalog>(
  function QuoteCompareCardCatalog(
    { className, quotes = DEFAULT_QUOTES, defaultSelectedId, onSelect, ...props },
    ref
  ) {
    const [selected, setSelected] = React.useState<string | undefined>(defaultSelectedId)
    const cheapest = Math.min(...quotes.map((q) => q.amount))

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">Compare quotes</h4>
        <div className="mt-3 space-y-2">
          {quotes.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                setSelected(q.id)
                onSelect?.(q.id)
              }}
              className={cn(
                "w-full rounded-md border px-3 py-2.5 text-left transition-colors",
                selected === q.id
                  ? "border-primary bg-primary/10"
                  : "border-border bg-transparent hover:border-primary/50"
              )}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="truncate text-sm font-medium text-foreground">
                  {q.vendor}
                  <span className="ml-1.5 text-xs text-muted-foreground tabular-nums">
                    {q.rating.toFixed(1)}
                  </span>
                </span>
                <span className="shrink-0 text-sm font-semibold text-foreground tabular-nums">
                  {fmtIN(q.amount)}
                  {q.amount === cheapest && (
                    <span className="ml-1.5 rounded-full bg-success/10 px-1.5 py-0.5 text-[9px] font-medium text-success">
                      Lowest
                    </span>
                  )}
                </span>
              </span>
              <span className="mt-0.5 block text-xs text-muted-foreground">{q.includes}</span>
            </button>
          ))}
        </div>
      </div>
    )
  }
)

export default QuoteCompareCardCatalog
