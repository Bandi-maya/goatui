"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, PlusIcon } from "../lib/icons";

export interface QualityTip {
  id: string;
  label: string;
  points: number;
  done?: boolean;
}

export interface ListingQualityMeterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onFix"> {
  listingLabel?: string;
  score?: number;
  tips?: QualityTip[];
  onFix?: (id: QualityTip["id"]) => void;
}

const DEFAULT_TIPS: QualityTip[] = [
  { id: "qt-1", label: "Add 3 more photos", points: 15, done: true },
  { id: "qt-2", label: "Fill in the material field", points: 10 },
  { id: "qt-3", label: "Write 40 more characters of description", points: 12 },
];

function toneFor(score: number) {
  if (score >= 80) return "text-success";
  if (score >= 50) return "text-warning";
  return "text-destructive";
}

const ListingQualityMeter = React.forwardRef<HTMLDivElement, ListingQualityMeterProps>(
  (
    { className, listingLabel = "Hand-block printed cushion cover", score = 68, tips = DEFAULT_TIPS, onFix, ...props },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-3">
        <span
          role="meter"
          aria-valuenow={score}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Listing quality score"
          className={cn(
            "flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full border-4",
            score >= 80 ? "border-success/60" : score >= 50 ? "border-warning/60" : "border-destructive/60"
          )}
        >
          <span className={cn("font-serif text-lg leading-none tabular-nums", toneFor(score))}>{score}</span>
        </span>
        <span className="min-w-0">
          <span className="block font-serif text-lg text-foreground">Listing quality</span>
          <span className="block truncate text-xs text-muted-foreground">{listingLabel}</span>
        </span>
      </div>
      <ul className="mt-3 space-y-1.5">
        {tips.map((t) => (
          <li key={t.id} className="flex items-center gap-2.5">
            <span
              className={cn(
                "flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full",
                t.done ? "bg-success/10 text-success" : "bg-primary/10 text-primary"
              )}
            >
              {t.done ? <CheckIcon className="h-3 w-3" aria-hidden /> : <PlusIcon className="h-3 w-3" aria-hidden />}
            </span>
            <span className={cn("min-w-0 flex-1 text-sm", t.done ? "text-muted-foreground line-through" : "text-foreground")}>
              {t.label}
            </span>
            {t.done ? null : (
              <button
                type="button"
                onClick={() => onFix?.(t.id)}
                className="shrink-0 rounded-md border border-border px-2 py-0.5 text-[10px] font-medium text-foreground transition-colors hover:bg-muted"
              >
                +{t.points} pts
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
);
ListingQualityMeter.displayName = "ListingQualityMeter";

export { ListingQualityMeter };
