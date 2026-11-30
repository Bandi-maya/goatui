"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface RestTimerRingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  /** Seconds left. */
  secondsLeft?: number;
  /** Total rest in seconds. */
  totalSeconds?: number;
  onSkip?: () => void;
}

/** Rest timer ring: circular countdown between sets with a skip action. */
export const RestTimerRing = React.forwardRef<HTMLDivElement, RestTimerRingProps>(function RestTimerRing(
  { className, secondsLeft = 0, totalSeconds = 60, onSkip, ...props }, ref
) {
  const R = 34;
  const C = 2 * Math.PI * R;
  const frac = totalSeconds > 0 ? Math.min(Math.max(secondsLeft / totalSeconds, 0), 1) : 0;
  const mm = Math.floor(secondsLeft / 60);
  const ss = secondsLeft % 60;
  return (
    <div ref={ref} className={cn("flex w-full max-w-xs flex-col items-center gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="relative" role="timer" aria-label={`Rest ${mm}:${String(ss).padStart(2, "0")} remaining`}>
        <svg width={88} height={88} viewBox="0 0 88 88" aria-hidden="true">
          <circle cx={44} cy={44} r={R} fill="none" strokeWidth={7} className="stroke-muted" />
          <circle
            cx={44} cy={44} r={R} fill="none" strokeWidth={7} strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C * (1 - frac)}
            transform="rotate(-90 44 44)"
            className="stroke-primary transition-[stroke-dashoffset] duration-300 ease-out motion-reduce:transition-none"
          />
        </svg>
        <p className="absolute inset-0 flex items-center justify-center text-lg font-bold tabular-nums text-foreground">
          {mm}:{String(ss).padStart(2, "0")}
        </p>
      </div>
      <p className="text-xs text-muted-foreground">Rest between sets</p>
      {onSkip && (
        <button
          type="button"
          onClick={onSkip}
          className={cn("rounded-full border border-border px-3.5 py-1 text-xs font-medium text-foreground transition-transform duration-150 ease-out active:scale-95 motion-reduce:transition-none", FOCUS_RING)}
        >
          Skip rest
        </button>
      )}
    </div>
  );
});
