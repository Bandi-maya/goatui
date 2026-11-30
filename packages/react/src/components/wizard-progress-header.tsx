"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface WizardStep {
  id: string;
  label: string;
  description?: string;
}
export interface WizardProgressHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  steps: WizardStep[];
  /** Index of the current step. */
  current: number;
  /** Called when a finished step is chosen. Later steps cannot be jumped to. */
  onStepClick?: (index: number) => void;
}

/** Header for a multi-step form: numbered steps joined by a line. Finished steps show a check and can be clicked to go back. */
const WizardProgressHeader = React.forwardRef<HTMLElement, WizardProgressHeaderProps>(
  ({ steps, current, onStepClick, className, ...props }, ref) => (
    <nav ref={ref} aria-label="Progress" className={cn("w-full", className)} {...props}>
      <ol className="flex items-start">
        {steps.map((s, i) => {
          const done = i < current;
          const active = i === current;
          const dot = (
            <span aria-hidden className={cn("grid size-7 shrink-0 place-items-center rounded-full border text-xs font-semibold", done && "border-primary bg-primary text-primary-foreground", active && "border-primary text-primary ring-4 ring-primary/15", !done && !active && "border-border text-muted-foreground")}>
              {done ? "✓" : i + 1}
            </span>
          );
          const text = (
            <span className="min-w-0 text-left">
              <span className={cn("block truncate text-sm", active ? "font-semibold text-foreground" : "text-muted-foreground max-sm:sr-only")}>{s.label}</span>
              {s.description ? <span className="hidden truncate text-xs text-muted-foreground sm:block">{s.description}</span> : null}
            </span>
          );
          return (
            <li key={s.id} aria-current={active ? "step" : undefined} data-state={done ? "done" : active ? "current" : "todo"} className={cn("flex min-w-0 items-start gap-2", i < steps.length - 1 && "flex-1")}>
              {done && onStepClick ? (
                <button type="button" onClick={() => onStepClick(i)} className="flex min-w-0 items-start gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{dot}{text}<span className="sr-only">, completed</span></button>
              ) : (
                <span className="flex min-w-0 items-start gap-2">{dot}{text}</span>
              )}
              {i < steps.length - 1 ? <span aria-hidden className={cn("mx-2 mt-3.5 h-px min-w-4 flex-1", done ? "bg-primary" : "bg-border")} /> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  )
);
WizardProgressHeader.displayName = "WizardProgressHeader";
export { WizardProgressHeader };
