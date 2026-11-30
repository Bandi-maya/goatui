"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface FormWizardStep {
  id: string;
  label: string;
  content: React.ReactNode;
  /** Return false (or resolve false) to stay on this step when Next is pressed. */
  validate?: () => boolean | Promise<boolean>;
}

export interface FormWizardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  steps: FormWizardStep[];
  step?: number;
  defaultStep?: number;
  onStepChange?: (index: number) => void;
  /** Called when Finish is pressed on the last step and its validate passes. */
  onComplete?: () => void | Promise<void>;
  backLabel?: string;
  nextLabel?: string;
  finishLabel?: string;
}

const btn = "inline-flex min-h-11 items-center justify-center rounded-lg px-5 text-sm font-medium disabled:opacity-50";

/** Shell for a multi-step form: progress list, current step, Back and Next. You own the fields; steps can block Next with validate. Earlier steps can be revisited from the progress list. */
export const FormWizard = React.forwardRef<HTMLDivElement, FormWizardProps>(({ steps, step, defaultStep = 0, onStepChange, onComplete, backLabel = "Back", nextLabel = "Next", finishLabel = "Finish", className, ...props }, ref) => {
  const [raw, setStep] = useControllable(step, defaultStep, onStepChange);
  const index = Math.min(Math.max(0, raw), Math.max(0, steps.length - 1));
  const [busy, setBusy] = React.useState(false);
  const heading = React.useRef<HTMLHeadingElement>(null);
  const mounted = React.useRef(false);
  React.useEffect(() => {
    if (mounted.current) heading.current?.focus();
    mounted.current = true;
  }, [index]);
  if (steps.length === 0) return null;
  const current = steps[index];
  const last = index === steps.length - 1;
  const next = async () => {
    setBusy(true);
    try {
      const ok = current.validate ? await current.validate() : true;
      if (!ok) return;
      if (last) await onComplete?.();
      else setStep(index + 1);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div ref={ref} className={cn("space-y-6", className)} {...props}>
      <ol aria-label="Progress" className="flex flex-wrap gap-2">
        {steps.map((s, i) => {
          const state = i < index ? "done" : i === index ? "current" : "todo";
          const content = (
            <>
              <span aria-hidden="true" className={cn("flex size-6 items-center justify-center rounded-full border text-xs", state === "todo" ? "border-border text-muted-foreground" : "border-primary bg-primary text-primary-foreground")}>{state === "done" ? "✓" : i + 1}</span>
              <span>{s.label}</span>
              {state === "done" && <span className="sr-only">, completed</span>}
            </>
          );
          return (
            <li key={s.id} aria-current={state === "current" ? "step" : undefined}>
              {state === "done" ? (
                <button type="button" onClick={() => setStep(i)} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm">{content}</button>
              ) : (
                <span className={cn("inline-flex min-h-11 items-center gap-2 px-2 text-sm", state === "todo" && "text-muted-foreground")}>{content}</span>
              )}
            </li>
          );
        })}
      </ol>
      <section aria-labelledby={`${current.id}-heading`}>
        <h2 id={`${current.id}-heading`} ref={heading} tabIndex={-1} className="mb-4 text-lg font-semibold outline-none">{current.label}</h2>
        {current.content}
      </section>
      <div className="flex justify-between gap-3">
        <button type="button" disabled={index === 0 || busy} onClick={() => setStep(index - 1)} className={cn(btn, "border border-border bg-card")}>{backLabel}</button>
        <button type="button" disabled={busy} onClick={next} className={cn(btn, "bg-primary text-primary-foreground")}>{last ? finishLabel : nextLabel}</button>
      </div>
    </div>
  );
});
FormWizard.displayName = "FormWizard";
