"use client"

import * as React from "react"

import { cn } from "../lib/utils"
import { ShieldIcon } from "../lib/icons"

/** Service guarantee card with a claim action. */
export interface ServiceGuaranteeCardPropsCatalog
  extends React.HTMLAttributes<HTMLDivElement> {
  heading?: string
  body?: string
  windowDays?: number
  onClaim?: () => void
}

export const ServiceGuaranteeCardCatalog = React.forwardRef<HTMLDivElement, ServiceGuaranteeCardPropsCatalog>(
  function ServiceGuaranteeCardCatalog(
    {
      className,
      heading = "30-day fix-free guarantee",
      body = "If the same issue comes back within 30 days, we fix it again at no cost. No questions, no forms.",
      windowDays = 30,
      onClaim,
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
        <div className="flex items-center gap-2.5">
          <span
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-success/10 text-success"
            aria-hidden="true"
          >
            <ShieldIcon className="h-4 w-4" />
          </span>
          <h4 className="font-serif text-lg text-foreground">{heading}</h4>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
        <button
          type="button"
          onClick={onClaim}
          className="mt-3 inline-flex rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground"
        >
          Claim a free re-fix (within {windowDays} days)
        </button>
      </div>
    )
  }
)

export default ServiceGuaranteeCardCatalog
