"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Chevron } from "../lib/use-dismiss";

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export interface StepperStep {
  id: string;
  label: string;
  /** Second line under the label. Shown in the vertical layout and under the current step. */
  description?: string;
  /** Marks the step as skippable. Shown as small text. */
  optional?: boolean;
  /** Paints the step as failed until the user fixes it. */
  error?: boolean;
}

export interface StepperProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  steps: readonly StepperStep[];
  /** Index of the current step. */
  current?: number;
  defaultCurrent?: number;
  onCurrentChange?: (index: number) => void;
  orientation?: "horizontal" | "vertical";
  /** When true, only steps up to the current one can be clicked. When false, any step can. */
  linear?: boolean;
  /** Turns the step buttons into plain indicators. */
  readOnly?: boolean;
  /** Accessible name of the navigation. */
  label?: string;
}

function CheckGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

function ErrorGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
      <path d="M12 6v7M12 18h.01" />
    </svg>
  );
}

/** Numbered progress through a fixed list of steps. Horizontal or vertical, with filling connectors. */
export const Stepper = React.forwardRef<HTMLElement, StepperProps>(
  ({ steps, current, defaultCurrent = 0, onCurrentChange, orientation = "horizontal", linear = true, readOnly, label = "Progress", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultCurrent);
    const now = Math.min(Math.max(current ?? inner, 0), Math.max(steps.length - 1, 0));
    const go = (i: number) => {
      if (readOnly || i === now) return;
      if (current === undefined) setInner(i);
      onCurrentChange?.(i);
    };
    const vertical = orientation === "vertical";
    return (
      <nav ref={ref} aria-label={label} className={cn("min-w-0 max-w-full", vertical ? "w-fit" : "w-fit overflow-x-auto px-1", className)} {...props}>
        <ol className={cn("m-0 flex list-none p-0", vertical ? "flex-col" : "items-start")}>
          {steps.map((s, i) => {
            const done = i < now && !s.error;
            const active = i === now;
            const locked = readOnly || (linear && i > now);
            const last = i === steps.length - 1;
            return (
              <li key={s.id} className={cn("flex", vertical ? "flex-col" : "items-start", !vertical && !last && "flex-1")}>
                <div className={cn("flex", vertical ? "items-stretch" : "items-start")}>
                  <button
                    type="button"
                    aria-current={active ? "step" : undefined}
                    disabled={locked && !active}
                    onClick={() => go(i)}
                    className={cn("flex min-h-11 items-center gap-2 rounded-full pr-1 text-left transition-transform duration-100 disabled:cursor-default", !locked && "active:scale-[0.97]", ring)}
                  >
                    <span
                      className={cn(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-full border text-xs font-semibold tabular-nums transition-[background-color,color,border-color,transform] duration-200 ease-out",
                        s.error ? "border-destructive bg-destructive text-primary-foreground" : done ? "border-transparent bg-primary text-primary-foreground" : active ? "border-primary bg-card text-primary scale-110" : "border-border bg-card text-muted-foreground",
                      )}
                    >
                      {s.error ? <ErrorGlyph /> : done ? <CheckGlyph /> : i + 1}
                    </span>
                    <span className={cn("min-w-0", !vertical && !active && "hidden sm:block")}>
                      <span className={cn("block truncate text-sm font-medium", active ? "text-foreground" : "text-muted-foreground", s.error && "text-destructive")}>{s.label}</span>
                      {(s.optional || (s.description && (vertical || active))) && (
                        <span className="block truncate text-xs text-muted-foreground">{s.optional && !s.description ? "Optional" : s.description}</span>
                      )}
                    </span>
                  </button>
                  {!vertical && !last && (
                    <span aria-hidden className="mx-0.5 mt-[21px] h-0.5 min-w-1 flex-1 overflow-hidden rounded-full bg-border sm:mx-1 sm:min-w-10">
                      <span className={cn("block h-full origin-left rounded-full bg-primary transition-transform duration-300 ease-out", i < now ? "scale-x-100" : "scale-x-0")} />
                    </span>
                  )}
                </div>
                {vertical && !last && (
                  <span aria-hidden className="ml-4 h-6 w-0.5 -translate-x-1/2 overflow-hidden rounded-full bg-border">
                    <span className={cn("block w-full origin-top rounded-full bg-primary transition-transform duration-300 ease-out", i < now ? "h-full scale-y-100" : "h-full scale-y-0")} />
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    );
  },
);
Stepper.displayName = "Stepper";

export interface WizardStep extends StepperStep {
  /** Panel shown while this step is current. */
  content: React.ReactNode;
  /** When false, Next stays disabled on this step. Defaults to true. */
  canAdvance?: boolean;
}

export interface StepWizardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  steps: readonly WizardStep[];
  current?: number;
  defaultCurrent?: number;
  onCurrentChange?: (index: number) => void;
  /** Called when Finish is pressed on the last step. */
  onComplete?: () => void;
  backLabel?: string;
  nextLabel?: string;
  finishLabel?: string;
}

/** A Stepper with a content panel and Back and Next buttons. Next is disabled until the step says it can advance. */
export const StepWizard = React.forwardRef<HTMLDivElement, StepWizardProps>(
  ({ steps, current, defaultCurrent = 0, onCurrentChange, onComplete, backLabel = "Back", nextLabel = "Next", finishLabel = "Finish", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultCurrent);
    const now = Math.min(Math.max(current ?? inner, 0), Math.max(steps.length - 1, 0));
    const set = (i: number) => {
      if (current === undefined) setInner(i);
      onCurrentChange?.(i);
    };
    const step = steps[now];
    if (!step) return null;
    const last = now === steps.length - 1;
    const can = step.canAdvance !== false;
    const btn = "inline-flex h-11 items-center justify-center gap-1 rounded-full px-5 text-sm font-medium transition-transform duration-100 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";
    return (
      <div ref={ref} className={cn("w-fit min-w-0 max-w-full rounded-2xl border border-border bg-card p-4 text-card-foreground sm:p-5", className)} {...props}>
        <Stepper steps={steps} current={now} onCurrentChange={set} label="Wizard progress" />
        <div key={step.id} role="group" aria-label={step.label} className="mt-4 min-w-0">
          {step.content}
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <button type="button" disabled={now === 0} onClick={() => set(now - 1)} className={cn(btn, "pl-3 text-muted-foreground [@media(hover:hover)]:hover:bg-muted", ring)}>
            <Chevron dir="left" size={16} />
            {backLabel}
          </button>
          <button type="button" disabled={!can} onClick={() => (last ? onComplete?.() : set(now + 1))} className={cn(btn, "bg-primary text-primary-foreground [@media(hover:hover)]:hover:opacity-90", !last && "pr-3", ring)}>
            {last ? finishLabel : nextLabel}
            {!last && <Chevron dir="right" size={16} />}
          </button>
        </div>
      </div>
    );
  },
);
StepWizard.displayName = "StepWizard";
