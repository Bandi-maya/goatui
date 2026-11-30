"use client"

import * as React from "react"

import { cn } from "../lib/utils"

/** Toggle to request the same technician who served before. */
export interface PreferredTechnicianRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  technicianName?: string
  lastVisit?: string
  defaultOn?: boolean
  onChange?: (on: boolean) => void
}

export const PreferredTechnicianRow = React.forwardRef<HTMLDivElement, PreferredTechnicianRowProps>(
  function PreferredTechnicianRow(
    {
      className,
      technicianName = "Ravi K.",
      lastVisit = "14 Nov",
      defaultOn = true,
      onChange,
      ...props
    },
    ref
  ) {
    const [on, setOn] = React.useState(defaultOn)

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
          {technicianName
            .split(" ")
            .map((p) => p.charAt(0))
            .join("")}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">
            Request {technicianName} again
          </p>
          <p className="text-xs text-muted-foreground">Fixed your tap on {lastVisit}</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label={`Request ${technicianName} again`}
          onClick={() => {
            const next = !on
            setOn(next)
            onChange?.(next)
          }}
          className={cn(
            "relative h-6 w-11 shrink-0 rounded-full transition-colors",
            on ? "bg-primary" : "bg-border"
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 h-5 w-5 rounded-full bg-card shadow transition-all",
              on ? "left-[22px]" : "left-0.5"
            )}
          />
        </button>
      </div>
    )
  }
)

export default PreferredTechnicianRow
