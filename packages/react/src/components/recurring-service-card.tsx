"use client"

import * as React from "react"

import { cn } from "../lib/utils"

export interface ServiceFrequency {
  id: string
  label: string
  savingsPct?: number
}

const DEFAULT_FREQUENCIES: ServiceFrequency[] = [
  { id: "weekly", label: "Weekly", savingsPct: 15 },
  { id: "fortnightly", label: "Every 2 weeks", savingsPct: 10 },
  { id: "monthly", label: "Monthly" },
]

/** Set up a repeat-the-service plan with a frequency picker and next visit. */
export interface RecurringServiceCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  service?: string
  nextVisit?: string
  frequencies?: ServiceFrequency[]
  defaultFrequencyId?: string
  onChange?: (frequencyId: string) => void
}

export const RecurringServiceCard = React.forwardRef<HTMLDivElement, RecurringServiceCardProps>(
  function RecurringServiceCard(
    {
      className,
      service = "Full home deep clean",
      nextVisit = "Sat, 6 Dec",
      frequencies = DEFAULT_FREQUENCIES,
      defaultFrequencyId = "fortnightly",
      onChange,
      ...props
    },
    ref
  ) {
    const [selected, setSelected] = React.useState(defaultFrequencyId)

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">Repeat this service</h4>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {service} · next visit {nextVisit}
        </p>
        <div className="mt-3 space-y-2">
          {frequencies.map((f) => (
            <label
              key={f.id}
              className={cn(
                "flex cursor-pointer items-center justify-between rounded-md border px-3 py-2 text-sm transition-colors",
                selected === f.id
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-border text-foreground"
              )}
            >
              <span className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="recurring-frequency"
                  checked={selected === f.id}
                  onChange={() => {
                    setSelected(f.id)
                    onChange?.(f.id)
                  }}
                  className="h-3.5 w-3.5 accent-primary"
                />
                {f.label}
              </span>
              {f.savingsPct && (
                <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success tabular-nums">
                  Save {f.savingsPct}%
                </span>
              )}
            </label>
          ))}
        </div>
      </div>
    )
  }
)

export default RecurringServiceCard
