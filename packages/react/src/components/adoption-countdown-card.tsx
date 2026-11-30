"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CountdownStep {
  id: string;
  label: string;
  done: boolean;
}

const DEFAULT_STEPS: CountdownStep[] = [
  { id: "home-check", label: "Home check passed", done: true },
  { id: "paperwork", label: "Paperwork signed", done: true },
  { id: "pickup", label: "Pickup day", done: false },
];

/** Countdown to adoption day with the remaining steps. */
export interface AdoptionCountdownCardProps extends React.HTMLAttributes<HTMLDivElement> {
  petName?: string;
  daysToGo?: number;
  pickupLabel?: string;
  steps?: CountdownStep[];
}

export const AdoptionCountdownCard = React.forwardRef<HTMLDivElement, AdoptionCountdownCardProps>(
  function AdoptionCountdownCard(
    {
      className,
      petName = "Coco",
      daysToGo = 4,
      pickupLabel = "Sat, 6 Dec",
      steps = DEFAULT_STEPS,
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 text-center shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-xs text-muted-foreground">{petName} comes home in</p>
        <p className="mt-1 font-serif text-4xl text-foreground tabular-nums">{daysToGo} days</p>
        <p className="mt-1 text-xs text-muted-foreground">Pickup: {pickupLabel}</p>
        <div className="mt-3 border-t border-dashed border-border" />
        <ul className="mt-3 space-y-1.5 text-left">
          {steps.map((s) => (
            <li key={s.id} className="flex items-center gap-2 text-sm">
              <span
                className={cn(
                  "inline-flex h-4 w-4 items-center justify-center rounded-full border",
                  s.done ? "border-success bg-success/10" : "border-border"
                )}
                aria-hidden="true"
              >
                {s.done && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="h-2.5 w-2.5 text-success">
                    <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span className={s.done ? "text-foreground" : "text-muted-foreground"}>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);

export default AdoptionCountdownCard;
