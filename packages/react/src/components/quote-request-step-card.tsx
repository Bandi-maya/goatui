"use client"

import * as React from "react"

import { cn } from "../lib/utils"
import { ArrowRightIcon } from "../lib/icons"

/** One step of a quote-request flow: title, instructions, photo count, continue. */
export interface QuoteRequestStepCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  step?: number
  totalSteps?: number
  title?: string
  instructions?: string
  photosAdded?: number
  photosMax?: number
  onContinue?: () => void
}

export const QuoteRequestStepCard = React.forwardRef<HTMLDivElement, QuoteRequestStepCardProps>(
  function QuoteRequestStepCard(
    {
      className,
      step = 2,
      totalSteps = 3,
      title = "Describe the job",
      instructions = "Tell the pro what is broken, how long it has been an issue, and add photos so they can quote accurately.",
      photosAdded = 3,
      photosMax = 5,
      onContinue,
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
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="tabular-nums">
            Step {step} of {totalSteps}
          </span>
          <span className="tabular-nums">
            {photosAdded}/{photosMax} photos
          </span>
        </div>
        <div className="mt-1.5 flex gap-1">
          {Array.from({ length: totalSteps }, (_, i) => (
            <span
              key={i}
              className={cn(
                "h-1 flex-1 rounded-full",
                i < step ? "bg-primary" : "bg-border"
              )}
            />
          ))}
        </div>
        <h4 className="mt-3 font-serif text-lg text-foreground">{title}</h4>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{instructions}</p>
        <button
          type="button"
          onClick={onContinue}
          className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-primary bg-primary px-3 py-2.5 text-sm font-medium text-primary-foreground"
        >
          Continue <ArrowRightIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    )
  }
)

export default QuoteRequestStepCard
