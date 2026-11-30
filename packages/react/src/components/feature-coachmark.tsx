"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type CoachmarkPlacement = "top" | "bottom" | "left" | "right";

export interface FeatureCoachmarkProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** The element being introduced. */
  children: React.ReactNode;
  open: boolean;
  title: string;
  description?: string;
  placement?: CoachmarkPlacement;
  /** Position in a tour, e.g. step 2 of 5. */
  step?: number;
  totalSteps?: number;
  onNext?: () => void;
  onBack?: () => void;
  /** Skip or close. Also runs on Escape. */
  onSkip?: () => void;
  nextLabel?: string;
}

const POS: Record<CoachmarkPlacement, string> = {
  top: "bottom-full left-1/2 mb-3 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-3 -translate-x-1/2",
  left: "right-full top-1/2 mr-3 -translate-y-1/2",
  right: "left-full top-1/2 ml-3 -translate-y-1/2",
};

/** Coachmark next to an element. Not modal: the page stays usable. Moves focus to the primary button on open, Escape skips. */
const FeatureCoachmark = React.forwardRef<HTMLDivElement, FeatureCoachmarkProps>(({ children, open, title, description, placement = "bottom", step, totalSteps, onNext, onBack, onSkip, nextLabel, className, ...props }, ref) => {
  const id = React.useId();
  const primary = React.useRef<HTMLButtonElement | null>(null);
  React.useEffect(() => { if (open) primary.current?.focus(); }, [open, step]);
  const last = step !== undefined && totalSteps !== undefined && step >= totalSteps;
  return (
    <div ref={ref} className={cn("relative inline-block", className)} {...props}>
      {children}
      {open && (
        <div role="dialog" aria-modal="false" aria-labelledby={`${id}-t`} aria-describedby={description ? `${id}-d` : undefined} onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); onSkip?.(); } }} className={cn("absolute z-40 w-64 rounded-xl border border-border bg-popover p-3 text-popover-foreground shadow-lg", POS[placement])}>
          {step !== undefined && totalSteps !== undefined && <p className="text-[11px] tabular-nums text-muted-foreground">Step {step} of {totalSteps}</p>}
          <h3 id={`${id}-t`} className="text-sm font-semibold">{title}</h3>
          {description && <p id={`${id}-d`} className="mt-1 text-xs text-muted-foreground">{description}</p>}
          <div className="mt-3 flex items-center justify-between gap-2">
            {onSkip ? <button type="button" onClick={onSkip} className="min-h-8 cursor-pointer rounded-md px-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Skip</button> : <span />}
            <span className="flex gap-1">
              {onBack && step !== undefined && step > 1 && <button type="button" onClick={onBack} className="min-h-8 cursor-pointer rounded-md border border-border px-3 text-xs hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Back</button>}
              {onNext && <button ref={primary} type="button" onClick={onNext} className="min-h-8 cursor-pointer rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{nextLabel ?? (last ? "Done" : "Next")}</button>}
            </span>
          </div>
        </div>
      )}
    </div>
  );
});
FeatureCoachmark.displayName = "FeatureCoachmark";

export { FeatureCoachmark };
