"use client"

import * as React from "react"

import { cn } from "../lib/utils"

/** High-visibility emergency banner with an immediate call CTA. */
export interface EmergencyCallBannerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  heading?: string
  subline?: string
  phoneLabel?: string
  onCall?: () => void
}

export const EmergencyCallBanner = React.forwardRef<HTMLDivElement, EmergencyCallBannerProps>(
  function EmergencyCallBanner(
    {
      className,
      heading = "Burst pipe or power failure?",
      subline = "24/7 emergency crew across Hyderabad. Average arrival 40 minutes.",
      phoneLabel = "Call now: 1800 419 0061",
      onCall,
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        role="alert"
        className={cn(
          "flex flex-col gap-3 rounded-md border border-destructive/40 bg-destructive/10 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-start gap-2.5">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0 text-destructive"
          >
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8 10a16 16 0 0 0 6 6l1.4-1.4a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2Z" />
          </svg>
          <div>
            <p className="text-sm font-semibold text-foreground">{heading}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{subline}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onCall}
          className="shrink-0 rounded-md border border-destructive bg-destructive px-4 py-2.5 text-sm font-semibold text-destructive-foreground"
        >
          {phoneLabel}
        </button>
      </div>
    )
  }
)

export default EmergencyCallBanner
