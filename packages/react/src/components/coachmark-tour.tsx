"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "../lib/utils";
import { modalBtnGhost, modalBtnPrimary } from "../lib/modal-core";

export interface TourStep {
  /** CSS selector of the element to highlight. If it is not found the card is centred. */
  target: string;
  title: string;
  body: React.ReactNode;
}

export interface CoachmarkTourProps {
  steps: readonly TourStep[];
  open: boolean;
  onClose: (reason: "finish" | "skip") => void;
  step?: number;
  defaultStep?: number;
  onStepChange?: (step: number) => void;
  /** Extra space around the highlighted element in px. */
  padding?: number;
  className?: string;
}

/** A step-by-step product tour. Dims the page, rings the target and shows a card next to it. Escape skips. */
function CoachmarkTour({ steps, open, onClose, step, defaultStep = 0, onStepChange, padding = 6, className }: CoachmarkTourProps) {
  const [inner, setInner] = React.useState(defaultStep);
  const n = Math.min(step ?? inner, steps.length - 1);
  const [rect, setRect] = React.useState<DOMRect | null>(null);
  const cur = steps[n];
  const go = (to: number) => {
    if (step === undefined) setInner(to);
    onStepChange?.(to);
  };
  const measure = React.useCallback(() => {
    const el = cur ? document.querySelector(cur.target) : null;
    setRect(el ? el.getBoundingClientRect() : null);
  }, [cur]);
  React.useLayoutEffect(() => {
    if (!open) return;
    document.querySelector(cur?.target ?? "")?.scrollIntoView?.({ block: "center" });
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [open, cur, measure]);
  const card = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (open) card.current?.focus();
  }, [open, n]);
  if (!open || !cur || typeof document === "undefined") return null;
  const last = n === steps.length - 1;
  const below = rect ? rect.bottom + 12 + 180 < window.innerHeight : true;
  const style: React.CSSProperties = rect
    ? { top: below ? rect.bottom + padding + 10 : Math.max(8, rect.top - padding - 10 - 170), left: Math.min(Math.max(8, rect.left), Math.max(8, window.innerWidth - 328)) }
    : { top: "40%", left: "50%", transform: "translateX(-50%)" };
  return createPortal(
    <div className="fixed inset-0 z-50" onKeyDown={(e) => e.key === "Escape" && onClose("skip")}>
      {rect ? (
        <div aria-hidden data-testid="tour-spot" className="pointer-events-none fixed rounded-lg ring-2 ring-primary transition-all duration-200" style={{ top: rect.top - padding, left: rect.left - padding, width: rect.width + padding * 2, height: rect.height + padding * 2, boxShadow: "0 0 0 9999px rgb(0 0 0 / 0.6)" }} />
      ) : (
        <div aria-hidden className="fixed inset-0 bg-black/60" />
      )}
      <div ref={card} role="dialog" aria-modal="false" aria-label={cur.title} tabIndex={-1} className={cn("fixed w-80 max-w-[calc(100vw-1rem)] rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-xl outline-none", className)} style={style}>
        <p className="text-xs text-muted-foreground">Step {n + 1} of {steps.length}</p>
        <h2 className="mt-1 text-base font-semibold">{cur.title}</h2>
        <div className="mt-1 text-sm text-muted-foreground">{cur.body}</div>
        <div className="mt-4 flex items-center justify-between gap-2">
          <button type="button" className="text-sm text-muted-foreground underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => onClose("skip")}>Skip</button>
          <div className="flex gap-2">
            {n > 0 && <button type="button" className={modalBtnGhost} onClick={() => go(n - 1)}>Back</button>}
            <button type="button" className={modalBtnPrimary} onClick={() => (last ? onClose("finish") : go(n + 1))}>{last ? "Done" : "Next"}</button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
CoachmarkTour.displayName = "CoachmarkTour";

export { CoachmarkTour };
