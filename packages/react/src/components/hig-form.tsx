"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StepValidationStep {
  id: string;
  label: string;
  detail: string;
}

export interface StepValidationTrackerProps extends React.ComponentPropsWithoutRef<"div"> {
  steps?: StepValidationStep[];
  onComplete?: () => void;
}

const DEFAULT_STEPS: StepValidationStep[] = [
  { id: "account", label: "Account", detail: "Email and password" },
  { id: "profile", label: "Profile", detail: "Display name and avatar" },
  { id: "review", label: "Review", detail: "Confirm the details" },
  { id: "done", label: "Done", detail: "Ready to publish" },
];

/** Vertical step rail with inline email validation, shake feedback and a progress line. */
const StepValidationTracker = React.forwardRef<HTMLDivElement, StepValidationTrackerProps>(
  ({ steps = DEFAULT_STEPS, onComplete, className, ...props }, ref) => {
    const [step, setStep] = React.useState(0);
    const [email, setEmail] = React.useState("");
    const [err, setErr] = React.useState("");
    const [shake, setShake] = React.useState(0);
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const progress = step / (steps.length - 1);
    const advance = () => {
      if (step === 0 && !emailOk) {
        setErr("Enter a valid email to continue.");
        setShake((s) => s + 1);
        return;
      }
      setErr("");
      if (step === steps.length - 2) onComplete?.();
      setStep((s) => Math.min(steps.length - 1, s + 1));
    };
    const back = (i: number) => {
      if (i < step) {
        setStep(i);
        setErr("");
      }
    };
    return (
      <div ref={ref} className={cn("mx-auto w-full max-w-[340px] min-w-0", className)} {...props}>
        <ol className="relative m-0 grid list-none gap-0.5 p-0 pl-0.5">
          <span className="absolute bottom-3.5 left-[15px] top-3.5 w-0.5 overflow-hidden rounded-sm bg-border" aria-hidden="true">
            <i
              className="block h-full w-full origin-top bg-primary transition-transform duration-700 [transition-timing-function:cubic-bezier(0.23,1,0.32,1)]"
              style={{ transform: `scaleY(${progress})` }}
            />
          </span>
          {steps.map((s, i) => {
            const state = i < step ? "done" : i === step ? "current" : "next";
            return (
              <li key={s.id} className="relative">
                <button
                  type="button"
                  className="flex min-h-11 w-full items-center gap-3 rounded-[10px] bg-transparent py-1.5 pl-0 pr-2 text-left transition-colors hover:not-disabled:bg-secondary focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:cursor-default"
                  onClick={() => back(i)}
                  disabled={i >= step}
                  aria-current={i === step ? "step" : undefined}
                  aria-label={`${s.label}${i < step ? ", completed, go back" : ""}`}
                >
                  <span
                    className={cn(
                      "relative grid h-7 w-7 flex-none place-items-center rounded-full border-2 bg-card text-white transition-all duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)]",
                      state === "done" && "border-primary bg-primary",
                      state === "current" && "border-primary scale-[1.08] after:block after:h-2 after:w-2 after:rounded-full after:bg-primary",
                      state === "next" && "border-border"
                    )}
                  >
                    {state === "done" && (
                      <svg viewBox="0 0 24 24" className="h-3 w-3" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    )}
                    {i === step && (
                      <i className="absolute -inset-0.5 rounded-full border-2 border-primary animate-[goat-hfo-ping_2s_cubic-bezier(0.23,1,0.32,1)_infinite] motion-reduce:hidden" aria-hidden="true" />
                    )}
                  </span>
                  <span className="grid min-w-0">
                    <b className={cn("text-[13px] font-semibold", state === "next" ? "text-muted-foreground" : "text-foreground")}>{s.label}</b>
                    <small className="text-[11px] text-muted-foreground">{s.detail}</small>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        {step === 0 && (
          <div key={shake} className={cn("ml-[42px] mt-3 grid gap-1.5", shake > 0 && "animate-[goat-hfo-shake_0.45s_cubic-bezier(0.23,1,0.32,1)]")}>
            <label htmlFor="hfo-email" className="text-[11.5px] font-semibold text-foreground">
              Work email
            </label>
            <input
              id="hfo-email"
              type="email"
              value={email}
              placeholder="you@studio.com"
              autoComplete="off"
              onChange={(e) => {
                setEmail(e.target.value);
                if (err) setErr("");
              }}
              aria-invalid={!!err}
              aria-describedby={err ? "hfo-err" : undefined}
              className="rounded-[10px] border border-border bg-card px-[11px] py-[9px] text-[13px] text-foreground outline-none transition-[border-color,box-shadow] duration-200 focus:border-primary focus:shadow-[0_0_0_3px_hsl(var(--primary)/0.14)] aria-[invalid=true]:border-destructive"
            />
            {err && (
              <p id="hfo-err" role="alert" className="m-0 text-[11.5px] text-destructive">
                {err}
              </p>
            )}
          </div>
        )}
        <div className="ml-[42px] mt-3.5 flex items-center justify-between gap-2.5">
          <span className="text-[11px] tabular-nums text-muted-foreground">
            Step {Math.min(step + 1, steps.length)} of {steps.length}
          </span>
          {step < steps.length - 1 ? (
            <button
              type="button"
              onClick={advance}
              className="min-h-[38px] rounded-[10px] bg-primary px-4 py-[9px] text-[13px] font-semibold text-white transition-all duration-200 hover:brightness-105 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
            >
              {step === steps.length - 2 ? "Finish" : "Continue"}
            </button>
          ) : (
            <span role="status" className="text-[12.5px] font-semibold text-success">
              All steps complete
            </span>
          )}
        </div>
      </div>
    );
  }
);
StepValidationTracker.displayName = "StepValidationTracker";

export { StepValidationTracker };
