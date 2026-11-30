"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconChevronDown } from "../lib/sections";

export interface VisitSummaryRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  /** Visit date, e.g. "Nov 18, 2026". */
  date: string;
  provider: string;
  /** Reason for visit, e.g. "Annual physical". */
  reason: string;
  /** Expanded body lines: diagnosis, notes, follow-up. */
  details?: { label: string; text: string }[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** Visit summary accordion row: date and reason, expanding to the visit notes. */
const VisitSummaryRow = React.forwardRef<HTMLElement, VisitSummaryRowProps>(
  ({ className, "aria-label": ariaLabel, date, provider, reason, details = [], open, defaultOpen = false, onOpenChange, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const uid = React.useId();
    const flip = () => {
      if (open === undefined) setInner(!isOpen);
      onOpenChange?.(!isOpen);
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-b border-border", className)} {...props}>
        <div className="mx-auto max-w-2xl px-4 py-2 sm:px-6">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={uid}
            onClick={flip}
            className="flex min-h-11 w-full items-center gap-3 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">{reason}</p>
              <p className="truncate text-xs text-muted-foreground">
                {provider} · <span className="tabular-nums">{date}</span>
              </p>
            </div>
            <IconChevronDown size={16} className={cn("shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none", isOpen && "rotate-180")} />
          </button>
          {isOpen && (
            <dl id={uid} className="space-y-2 pb-4 pl-1 pr-1">
              {details.map((d) => (
                <div key={d.label}>
                  <dt className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{d.label}</dt>
                  <dd className="mt-0.5 text-sm text-foreground">{d.text}</dd>
                </div>
              ))}
              {details.length === 0 && <p className="text-sm text-muted-foreground">No notes recorded for this visit.</p>}
            </dl>
          )}
        </div>
      </section>
    );
  }
);
VisitSummaryRow.displayName = "VisitSummaryRow";

export { VisitSummaryRow };
