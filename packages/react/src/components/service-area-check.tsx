"use client"

import * as React from "react"

import { cn } from "../lib/utils"

const COVERED_PINS: Record<string, string> = {
  "500001": "Abids",
  "500003": "Secunderabad",
  "500081": "Hitech City",
  "500034": "Banjara Hills",
}

/** Service-area check: enter a PIN/ZIP and see coverage plus the earliest visit. */
export interface ServiceAreaCheckProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCheck"> {
  heading?: string
  onCheck?: (pin: string) => void
}

export const ServiceAreaCheck = React.forwardRef<HTMLDivElement, ServiceAreaCheckProps>(
  function ServiceAreaCheck(
    { className, heading = "Do we serve your area?", onCheck, ...props },
    ref
  ) {
    const [pin, setPin] = React.useState("")
    const [result, setResult] = React.useState<null | { covered: boolean; area?: string }>(null)

    const check = () => {
      if (!/^\d{6}$/.test(pin)) return
      const area = COVERED_PINS[pin]
      setResult(area ? { covered: true, area } : { covered: false })
      onCheck?.(pin)
    }

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">{heading}</h4>
        <div className="mt-2 flex gap-2">
          <input
            aria-label="Enter your PIN code"
            value={pin}
            onChange={(e) => {
              setPin(e.target.value.replace(/\D/g, "").slice(0, 6))
              setResult(null)
            }}
            placeholder="PIN code"
            inputMode="numeric"
            className="min-w-0 flex-1 rounded-md border border-border bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary tabular-nums"
          />
          <button
            type="button"
            onClick={check}
            disabled={!/^\d{6}$/.test(pin)}
            className="rounded-md border border-primary bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground disabled:opacity-40"
          >
            Check
          </button>
        </div>
        {result && (
          <p
            className={cn(
              "mt-3 rounded-md px-3 py-2 text-sm",
              result.covered
                ? "bg-success/10 text-success"
                : "bg-warning/10 text-warning"
            )}
          >
            {result.covered
              ? `Yes, we cover ${result.area}. Earliest visit: tomorrow.`
              : "We do not cover this PIN yet. Join the waitlist below."}
          </p>
        )}
        <p className="mt-2 text-[11px] text-muted-foreground">
          Serving Hyderabad: 500001, 500003, 500081, 500034
        </p>
      </div>
    )
  }
)

export default ServiceAreaCheck
