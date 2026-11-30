"use client";

import * as React from "react";
import { ModalShell, modalBtnGhost, modalBtnPrimary, useControllable } from "../lib/modal-core";
import { cn } from "../lib/utils";

export interface ModalStep {
  id: string;
  title: string;
  content: React.ReactNode;
  /** Return false to keep the user on this step, for example when a field is invalid. */
  canContinue?: boolean;
}

export interface StepModalProps {
  steps: readonly ModalStep[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: React.ReactNode;
  step?: number;
  defaultStep?: number;
  onStepChange?: (step: number) => void;
  /** Runs when Finish is pressed on the last step. */
  onFinish?: () => void;
  finishLabel?: string;
  className?: string;
}

/** A multi-step flow in one modal with a progress bar, Back and Next, and a Finish action. */
function StepModal({ steps, open, defaultOpen, onOpenChange, title, step, defaultStep = 0, onStepChange, onFinish, finishLabel = "Finish", className }: StepModalProps) {
  const [isOpen, set] = useControllable(open, defaultOpen, onOpenChange);
  const [inner, setInner] = React.useState(defaultStep);
  const n = Math.min(step ?? inner, steps.length - 1);
  const go = (to: number) => {
    if (step === undefined) setInner(to);
    onStepChange?.(to);
  };
  const cur = steps[n];
  const last = n === steps.length - 1;
  return (
    <ModalShell open={isOpen} onOpenChange={set} title={title} description={cur ? `Step ${n + 1} of ${steps.length}: ${cur.title}` : undefined} className={className}>
      <div className="mt-4" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={n + 1} aria-label="Progress">
        <div className="flex gap-1.5">
          {steps.map((s, k) => (
            <span key={s.id} className={cn("h-1.5 flex-1 rounded-full transition-colors", k <= n ? "bg-primary" : "bg-muted")} />
          ))}
        </div>
      </div>
      <div className="mt-5 min-h-24">{cur?.content}</div>
      <div className="mt-6 flex justify-between gap-2">
        <button type="button" className={modalBtnGhost} disabled={n === 0} onClick={() => go(n - 1)}>Back</button>
        {last ? (
          <button type="button" className={modalBtnPrimary} disabled={cur?.canContinue === false} onClick={() => (onFinish?.(), set(false))}>{finishLabel}</button>
        ) : (
          <button type="button" className={modalBtnPrimary} disabled={cur?.canContinue === false} onClick={() => go(n + 1)}>Next</button>
        )}
      </div>
    </ModalShell>
  );
}
StepModal.displayName = "StepModal";

export { StepModal };
