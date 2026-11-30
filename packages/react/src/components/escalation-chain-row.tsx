"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon, CheckIcon } from "../lib/icons";

export interface EscalationStep {
  name: string;
  relation: string;
  phone: string;
}

const DEFAULT_STEPS: EscalationStep[] = [
  { name: "Ravi", relation: "son", phone: "+91 98000 12345" },
  { name: "Meena aunty", relation: "neighbour", phone: "+91 98000 67890" },
  { name: "108", relation: "ambulance", phone: "108" },
];

/** Who gets called, in what order, when a check-in goes unanswered. Tap a step when it is reached. */
export interface EscalationChainRowProps extends React.HTMLAttributes<HTMLDivElement> {
  waitLabel?: string;
  steps?: EscalationStep[];
}

export const EscalationChainRow = React.forwardRef<HTMLDivElement, EscalationChainRowProps>(
  function EscalationChainRow(
    {
      className,
      waitLabel = "If a check-in call goes unanswered for 10 min",
      steps = DEFAULT_STEPS,
      ...props
    },
    ref
  ) {
    const [reached, setReached] = React.useState<string[]>([]);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{waitLabel}</p>
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {steps.map((step, i) => {
            const done = reached.includes(step.name);
            return (
              <React.Fragment key={step.name}>
                {i > 0 ? (
                  <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                ) : null}
                <button
                  type="button"
                  aria-pressed={done}
                  aria-label={`${step.name}, ${step.relation}, ${step.phone}${done ? ", reached" : ""}`}
                  onClick={() =>
                    setReached((list) =>
                      done ? list.filter((n) => n !== step.name) : [...list, step.name]
                    )
                  }
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                    done
                      ? "border-success/50 bg-success/10 text-success"
                      : "border-border bg-background text-foreground hover:border-primary/50"
                  )}
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-border text-[10px] tabular-nums text-muted-foreground">
                    {done ? <CheckIcon className="h-2.5 w-2.5 text-success" /> : i + 1}
                  </span>
                  {step.name}
                  <span className="text-muted-foreground">· {step.relation}</span>
                </button>
              </React.Fragment>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Starts after 3 unanswered rings. Each step gets the live location.
        </p>
      </div>
    );
  }
);

export default EscalationChainRow;
