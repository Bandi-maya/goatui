import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface StepItem {
  label: string;
  description?: string;
}

export interface StepsProps extends Omit<React.OlHTMLAttributes<HTMLOListElement>, "children"> {
  steps: readonly StepItem[];
  /** Zero-based index of the current step. Earlier steps are complete. */
  current: number;
  orientation?: "horizontal" | "vertical";
}

/** Progress stepper. Complete steps show a check, the current step is aria-current="step". */
const Steps = React.forwardRef<HTMLOListElement, StepsProps>(({ steps, current, orientation = "horizontal", className, ...props }, ref) => (
  <ol ref={ref} data-orientation={orientation} className={cn("flex gap-3", orientation === "vertical" ? "flex-col" : "items-start", className)} {...props}>
    {steps.map((s, i) => {
      const state = i < current ? "complete" : i === current ? "current" : "upcoming";
      return (
        <li key={s.label} data-state={state} aria-current={state === "current" ? "step" : undefined} className={cn("flex min-w-0 gap-2.5", orientation === "horizontal" && "flex-1 flex-col")}>
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold tabular-nums",
                state === "complete" && "border-primary bg-primary text-primary-foreground",
                state === "current" && "border-primary text-primary",
                state === "upcoming" && "border-border text-muted-foreground"
              )}
            >
              {state === "complete" ? <CheckIcon className="size-3.5" /> : i + 1}
            </span>
            {orientation === "horizontal" && i < steps.length - 1 && <span aria-hidden className={cn("h-0.5 flex-1 rounded-full", i < current ? "bg-primary" : "bg-border")} />}
          </div>
          <div className="min-w-0">
            <p className={cn("text-xs font-medium", state === "upcoming" ? "text-muted-foreground" : "text-foreground")}>
              {s.label}
              <span className="sr-only">{state === "complete" ? " (complete)" : state === "current" ? " (current step)" : " (upcoming)"}</span>
            </p>
            {s.description && <p className="text-[11px] text-muted-foreground">{s.description}</p>}
          </div>
        </li>
      );
    })}
  </ol>
));
Steps.displayName = "Steps";

export { Steps };
