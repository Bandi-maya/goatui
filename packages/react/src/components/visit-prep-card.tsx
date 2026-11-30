"use client"

import * as React from "react"

import { cn } from "../lib/utils"
import { CheckIcon } from "../lib/icons"

const DEFAULT_STEPS = [
  "Clear the area around the work spot",
  "Keep pets in another room",
  "Note where the main switch / valve is",
  "Someone 18+ should be home",
]

/** How to prepare for the technician visit. */
export interface VisitPrepCardProps extends React.HTMLAttributes<HTMLDivElement> {
  appointment?: string
  steps?: string[]
}

export const VisitPrepCard = React.forwardRef<HTMLDivElement, VisitPrepCardProps>(
  function VisitPrepCard(
    { className, appointment = "AC service on Sat, 6 Dec, 10:00", steps = DEFAULT_STEPS, ...props },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">Before your visit</h4>
        <p className="mt-0.5 text-xs text-muted-foreground">{appointment}</p>
        <div className="mt-3 border-t border-dashed border-border" />
        <ul className="mt-3 space-y-2">
          {steps.map((s) => (
            <li key={s} className="flex items-start gap-2 text-sm text-foreground">
              <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
              {s}
            </li>
          ))}
        </ul>
      </div>
    )
  }
)

export default VisitPrepCard
