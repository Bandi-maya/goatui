"use client"

import * as React from "react"

import { cn } from "../lib/utils"

function PhotoTile({
  label,
  gradient,
  labelClass,
}: {
  label: string
  gradient: string
  labelClass: string
}) {
  return (
    <div className="relative overflow-hidden rounded-md">
      <div className={cn("h-28 w-full", gradient)} aria-hidden="true" />
      <span
        className={cn(
          "absolute left-2 top-2 rounded-sm px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em]",
          labelClass
        )}
      >
        {label}
      </span>
    </div>
  )
}

/** Labeled before/after photo pair shown side by side. */
export interface BeforeAfterPairCardPropsCatalog
  extends React.HTMLAttributes<HTMLDivElement> {
  job?: string
  service?: string
}

export const BeforeAfterPairCardCatalog = React.forwardRef<HTMLDivElement, BeforeAfterPairCardPropsCatalog>(
  function BeforeAfterPairCardCatalog(
    {
      className,
      job = "Kitchen tap overhaul",
      service = "Plumbing",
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
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="truncate font-serif text-lg text-foreground">{job}</h4>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
            {service}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <PhotoTile
            label="Before"
            gradient="bg-gradient-to-br from-warning/40 to-destructive/30"
            labelClass="bg-background/80 text-foreground"
          />
          <PhotoTile
            label="After"
            gradient="bg-gradient-to-br from-success/40 to-primary/30"
            labelClass="bg-background/80 text-foreground"
          />
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">Same spot, 3 days apart</p>
      </div>
    )
  }
)

export default BeforeAfterPairCardCatalog
