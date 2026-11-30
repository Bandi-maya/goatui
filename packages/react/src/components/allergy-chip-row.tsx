"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Allergy {
  id: string;
  name: string;
  severity: "mild" | "moderate" | "severe";
  /** e.g. "Hives" or "Anaphylaxis". */
  reaction?: string;
}

export interface AllergyChipRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title?: string;
  allergies: Allergy[];
  onRemove?: (id: string) => void;
}

const SEVERITY_STYLE: Record<Allergy["severity"], string> = {
  mild: "border-border bg-muted text-muted-foreground",
  moderate: "border-warning/40 bg-warning/10 text-warning",
  severe: "border-destructive/40 bg-destructive/10 text-destructive",
};

/** Allergy chip row: severity-coloured chips with reaction notes and optional removal. */
const AllergyChipRow = React.forwardRef<HTMLElement, AllergyChipRowProps>(
  ({ className, "aria-label": ariaLabel, title, allergies, onRemove, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        {title && <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</h2>}
        <ul className={cn("flex flex-wrap gap-2", title && "mt-3")}>
          {allergies.map((a) => (
            <li key={a.id}>
              <span
                className={cn(
                  "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-sm font-medium",
                  SEVERITY_STYLE[a.severity]
                )}
              >
                {a.name}
                <span className="text-xs font-normal opacity-80">
                  {a.severity}
                  {a.reaction ? ` · ${a.reaction}` : ""}
                </span>
                {onRemove && (
                  <button
                    type="button"
                    aria-label={`Remove allergy ${a.name}`}
                    onClick={() => onRemove(a.id)}
                    className="-mr-1 inline-flex size-6 items-center justify-center rounded-full transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
);
AllergyChipRow.displayName = "AllergyChipRow";

export { AllergyChipRow };
