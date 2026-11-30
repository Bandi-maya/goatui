"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "../lib/utils";

export interface TourStep {
  /** Optional CSS selector for the element to spotlight; falls back to a centered card. */
  target?: string;
  title: string;
  body: string;
}

export interface TourSpotlightProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  steps?: TourStep[];
  initialStep?: number;
  onStepChange?: (index: number) => void;
  onFinish?: () => void;
  className?: string;
}

const DEFAULT_STEPS: TourStep[] = [
  { title: "Welcome", body: "A quick tour of the workspace highlights." },
  { title: "Create", body: "Start a new project from the plus button." },
  { title: "Share", body: "Invite teammates from the share menu." },
];

const TourSpotlight = React.forwardRef<HTMLDivElement, TourSpotlightProps>(
  (
    { open, defaultOpen = false, onOpenChange, steps = DEFAULT_STEPS, initialStep = 0, onStepChange, onFinish, className },
    ref,
  ) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const [step, setStep] = React.useState(Math.min(initialStep, steps.length - 1));
    const [rect, setRect] = React.useState<{ top: number; left: number; width: number; height: number } | null>(null);

    const setOpen = (v: boolean) => {
      if (open === undefined) setInner(v);
      onOpenChange?.(v);
    };
    const goTo = (i: number) => {
      const next = Math.max(0, Math.min(i, steps.length - 1));
      setStep(next);
      onStepChange?.(next);
    };
    const finish = () => {
      setOpen(false);
      onFinish?.();
    };

    React.useLayoutEffect(() => {
      if (!isOpen || typeof document === "undefined") return;
      const sel = steps[step]?.target;
      const el = sel ? document.querySelector(sel) : null;
      if (el) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 || r.height > 0) {
          setRect({ top: r.top, left: r.left, width: r.width, height: r.height });
          return;
        }
      }
      setRect(null);
    }, [isOpen, step, steps]);

    React.useEffect(() => {
      if (!isOpen) return;
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") finish();
        if (e.key === "ArrowRight") goTo(step + 1);
        if (e.key === "ArrowLeft") goTo(step - 1);
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, step]);

    if (typeof document === "undefined" || !isOpen || steps.length === 0) return null;
    const current = steps[step];
    const last = step === steps.length - 1;

    return createPortal(
      <div ref={ref} className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Product tour">
        <div className="absolute inset-0 bg-black/70" onClick={finish} />
        {rect ? (
          <div
            data-testid="tour-spotlight-ring"
            aria-hidden
            className="pointer-events-none absolute rounded-lg ring-2 ring-primary"
            style={{
              top: rect.top - 6,
              left: rect.left - 6,
              width: rect.width + 12,
              height: rect.height + 12,
              boxShadow: "0 0 0 9999px rgba(0,0,0,0.55)",
            }}
          />
        ) : null}
        <div
          className={cn(
            "absolute w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-popover p-4 text-sm text-popover-foreground shadow-2xl",
            !rect && "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
            className,
          )}
          style={rect ? { top: rect.top + rect.height + 16, left: Math.max(16, rect.left) } : undefined}
        >
          <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            Step {step + 1} of {steps.length}
          </p>
          <h3 className="mt-1 font-semibold">{current.title}</h3>
          <p className="mt-1 text-xs text-muted-foreground">{current.body}</p>
          <div className="mt-3 flex items-center justify-between">
            <button
              type="button"
              onClick={finish}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Skip tour
            </button>
            <div className="flex gap-2">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => goTo(step - 1)}
                  className="rounded-md border border-border px-2.5 py-1 text-xs hover:bg-accent"
                >
                  Back
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => (last ? finish() : goTo(step + 1))}
                className="rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground hover:opacity-90"
              >
                {last ? "Finish" : "Next"}
              </button>
            </div>
          </div>
        </div>
      </div>,
      document.body,
    );
  },
);
TourSpotlight.displayName = "TourSpotlight";
export { TourSpotlight };
