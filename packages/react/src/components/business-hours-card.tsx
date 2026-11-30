"use client"

import * as React from "react"

import { cn } from "../lib/utils"

export interface DayHours {
  day: string
  hours: string
  closed?: boolean
}

const DEFAULT_HOURS: DayHours[] = [
  { day: "Mon - Fri", hours: "8:00 - 20:00" },
  { day: "Saturday", hours: "9:00 - 18:00" },
  { day: "Sunday", hours: "Closed", closed: true },
]

/** Weekly business hours with an open-now indicator. */
export interface BusinessHoursCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  business?: string
  hours?: DayHours[]
  openNow?: boolean
  opensAt?: string
}

export const BusinessHoursCard = React.forwardRef<HTMLDivElement, BusinessHoursCardProps>(
  function BusinessHoursCard(
    {
      className,
      business = "GreenLeaf Gardening",
      hours = DEFAULT_HOURS,
      openNow = true,
      opensAt,
      ...props
    },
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
        <div className="flex items-center justify-between gap-2">
          <h4 className="truncate font-serif text-lg text-foreground">{business}</h4>
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
              openNow ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
            )}
          >
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                openNow ? "bg-success" : "bg-warning"
              )}
            />
            {openNow ? "Open now" : opensAt ? `Opens ${opensAt}` : "Closed"}
          </span>
        </div>
        <ul className="mt-3 space-y-1.5">
          {hours.map((h) => (
            <li key={h.day} className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{h.day}</span>
              <span
                className={cn(
                  "tabular-nums",
                  h.closed ? "text-muted-foreground" : "text-foreground"
                )}
              >
                {h.hours}
              </span>
            </li>
          ))}
        </ul>
      </div>
    )
  }
)

export default BusinessHoursCard
