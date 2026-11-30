"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface SitterCheck {
  label: string;
  when: string;
}

/** The checks every sitter passes, with dates. */
export interface SitterVerificationRowProps extends React.HTMLAttributes<HTMLDivElement> {
  sitter?: string;
  checks?: SitterCheck[];
  explainer?: string;
}

export const SitterVerificationRow = React.forwardRef<HTMLDivElement, SitterVerificationRowProps>(
  function SitterVerificationRow(
    {
      className,
      sitter = "Bea",
      checks = [
        { label: "ID checked in person", when: "Jan 2024" },
        { label: "Background check", when: "renewed Mar 2026" },
        { label: "Insured for public liability", when: "to Mar 2027" },
        { label: "Canine first aid course", when: "May 2025" },
      ],
      explainer = "Every check is repeated on a cycle, and a sitter pauses bookings automatically if one lapses.",
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Checks and badges</p>
          <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
            all current
          </span>
        </div>
        <ul className="mt-2 space-y-1.5">
          {checks.map((c) => (
            <li key={c.label} className="flex items-center justify-between gap-2 text-sm">
              <span className="flex items-center gap-1.5 text-foreground">
                <CheckIcon className="h-3.5 w-3.5 text-success" />
                {c.label}
              </span>
              <span className="text-xs tabular-nums text-muted-foreground">{c.when}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-pressed={open}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            open ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {open ? "Hide how it works" : "How the checks work"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {open ? explainer : sitter + " passed all of these before their first booking, not after."}
        </p>
      </div>
    );
  }
);

export default SitterVerificationRow;
