"use client"

import * as React from "react"

import { cn } from "../lib/utils"
import { ClockIcon } from "../lib/icons"

const fmtIN = (n: number) => `Rs ${n.toLocaleString("en-IN")}`

/** Quote validity notice: amount, days left, accept action. */
export interface QuoteValidityRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAccept"> {
  vendor?: string
  amount?: number
  daysLeft?: number
  onAccept?: () => void
}

export const QuoteValidityRow = React.forwardRef<HTMLDivElement, QuoteValidityRowProps>(
  function QuoteValidityRow(
    { className, vendor = "Sparkline Services", amount = 5400, daysLeft = 6, onAccept, ...props },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-warning/10 text-warning"
          aria-hidden="true"
        >
          <ClockIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">
            Quote from {vendor}: {fmtIN(amount)}
          </p>
          <p className="text-xs text-muted-foreground tabular-nums">
            Valid for {daysLeft} more day{daysLeft === 1 ? "" : "s"}
          </p>
        </div>
        <button
          type="button"
          onClick={onAccept}
          className="shrink-0 rounded-md border border-primary bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
        >
          Accept quote
        </button>
      </div>
    )
  }
)

export default QuoteValidityRow
