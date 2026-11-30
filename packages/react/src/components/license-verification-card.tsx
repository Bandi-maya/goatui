"use client"

import * as React from "react"

import { cn } from "../lib/utils"
import { CheckIcon } from "../lib/icons"

export interface LicenseCheckItem {
  label: string
  reference: string
  verified: boolean
}

const DEFAULT_CHECKS: LicenseCheckItem[] = [
  { label: "Electrical contractor licence", reference: "TS-ELC-20411", verified: true },
  { label: "Liability insurance", reference: "Up to Rs 10 lakh", verified: true },
  { label: "Police verification", reference: "All technicians", verified: true },
]

/** Licensed/insured verification with reference numbers. */
export interface LicenseVerificationCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  business?: string
  checks?: LicenseCheckItem[]
}

export const LicenseVerificationCard = React.forwardRef<HTMLDivElement, LicenseVerificationCardProps>(
  function LicenseVerificationCard(
    { className, business = "Sparkline Services Pvt. Ltd.", checks = DEFAULT_CHECKS, ...props },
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
        <h4 className="font-serif text-lg text-foreground">{business}</h4>
        <p className="mt-0.5 text-xs text-muted-foreground">Credentials checked by us</p>
        <div className="mt-3 border-t border-dashed border-border" />
        <ul className="mt-3 space-y-2">
          {checks.map((c) => (
            <li key={c.label} className="flex items-start justify-between gap-3 text-sm">
              <span className="inline-flex items-start gap-1.5 text-foreground">
                <CheckIcon className="mt-0.5 h-3.5 w-3.5 text-success" aria-hidden="true" />
                {c.label}
              </span>
              <span className="shrink-0 text-xs text-muted-foreground">{c.reference}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  }
)

export default LicenseVerificationCard
