"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon } from "../lib/icons";

export interface TryStep {
  title: string;
  detail: string;
}

/** Banner explaining a home try-on programme with its steps. */
export interface TryAtHomeBannerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onStart"> {
  heading?: string;
  steps?: TryStep[];
  ctaLabel?: string;
  onStart?: () => void;
}

export const TryAtHomeBanner = React.forwardRef<HTMLDivElement, TryAtHomeBannerProps>(
  function TryAtHomeBanner(
    {
      className,
      heading = "Try 3 pairs at home, pay only for what stays",
      steps = [
        { title: "Pick 3", detail: "No charge upfront" },
        { title: "Try for 5 days", detail: "Keep the box handy" },
        { title: "Pay for keepers", detail: "Free return pickup" },
      ],
      ctaLabel = "Start a home trial",
      onStart,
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
        <p className="font-serif text-lg text-foreground">{heading}</p>
        <ol className="mt-3 grid gap-2 sm:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="flex items-start gap-2 rounded-md border border-dashed border-border p-2.5">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary tabular-nums">
                {i + 1}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-foreground">{step.title}</span>
                <span className="block text-xs text-muted-foreground">{step.detail}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-3 flex items-center gap-2 border-t border-dashed border-border pt-2">
          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            {ctaLabel} <ArrowRightIcon className="h-3 w-3" />
          </button>
          <p className="text-xs text-muted-foreground">Available in 28 cities. Card verified, not charged.</p>
        </div>
      </div>
    );
  }
);

export default TryAtHomeBanner;
