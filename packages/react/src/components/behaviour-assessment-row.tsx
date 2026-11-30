"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BehaviourTrait {
  label: string;
  value: string;
}

const CYCLE: Record<string, string> = { unknown: "yes", yes: "no", no: "unknown" };

/** The shelter's rated read on a pet: who they can live with. */
export interface BehaviourAssessmentRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAssess"> {
  petName?: string;
  assessorLabel?: string;
  traits?: BehaviourTrait[];
  onAssess?: (trait: string, value: string) => void;
}

export const BehaviourAssessmentRow = React.forwardRef<HTMLDivElement, BehaviourAssessmentRowProps>(
  function BehaviourAssessmentRow(
    {
      className,
      petName = "Sample Dog",
      assessorLabel = "assessed by the behaviour team",
      traits = [
        { label: "Cats", value: "yes" },
        { label: "Dogs", value: "yes" },
        { label: "Kids", value: "unknown" },
      ],
      onAssess,
      ...props
    },
    ref
  ) {
    const [ratings, setRatings] = React.useState(traits);
    const allRated = ratings.every((t) => t.value !== "unknown");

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
          <p className="text-sm font-medium text-foreground">Behaviour, {petName}</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              allRated ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
            )}
          >
            {allRated ? "Fully rated" : "In progress"}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{assessorLabel}. Tap a trait to change it.</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {ratings.map((t) => (
            <button
              key={t.label}
              type="button"
              aria-pressed={t.value === "yes"}
              onClick={() => {
                const next = CYCLE[t.value] ?? "unknown";
                setRatings(ratings.map((r) => (r.label === t.label ? { ...r, value: next } : r)));
                onAssess?.(t.label, next);
              }}
              className={cn(
                "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                t.value === "yes" && "border-transparent bg-success/15 text-success",
                t.value === "no" && "border-transparent bg-destructive/15 text-destructive",
                t.value === "unknown" && "border-border bg-transparent text-muted-foreground hover:bg-muted"
              )}
            >
              {t.label}: {t.value === "unknown" ? "not sure" : t.value}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {allRated
            ? "All three rated. The profile can go live."
            : "Rate every trait before the profile goes live."}
        </p>
      </div>
    );
  }
);

export default BehaviourAssessmentRow;
