"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { smallBtn } from "../lib/status-kit";

export type OnboardingState = "todo" | "submitted" | "verified" | "blocked";
export interface SupplierOnboardingStepProps {
  title: string;
  description?: string;
  state?: OnboardingState;
  /** Shown when blocked. */
  blockedReason?: string;
  onSubmit?: () => void;
  className?: string;
}

const words: Record<OnboardingState, string> = { todo: "To do", submitted: "Submitted, in review", verified: "Verified", blocked: "Blocked" };
const color: Record<OnboardingState, string> = { todo: "text-muted-foreground", submitted: "text-primary", verified: "text-success", blocked: "text-destructive" };

/** One step of supplier onboarding (tax form, bank details, insurance). Submit moves it into review; blocked says why. */
function SupplierOnboardingStep({ title, description, state = "todo", blockedReason, onSubmit, className }: SupplierOnboardingStepProps) {
  const [st, setSt] = React.useState(state);
  React.useEffect(() => setSt(state), [state]);
  return (
    <div className={cn("flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)}>
      <div className="min-w-40 flex-1"><p className="text-sm font-medium text-foreground">{title}</p>{description && <p className="text-xs text-muted-foreground">{description}</p>}{st === "blocked" && blockedReason && <p className="text-xs text-destructive">{blockedReason}</p>}</div>
      <p role="status" className={cn("text-sm font-medium", color[st])}>{words[st]}</p>
      {(st === "todo" || st === "blocked") && <button type="button" aria-label={`${st === "blocked" ? "Resubmit" : "Submit"} ${title}`} className={cn(smallBtn, "border border-border")} onClick={() => { setSt("submitted"); onSubmit?.(); }}>{st === "blocked" ? "Resubmit" : "Submit"}</button>}
    </div>
  );
}

export { SupplierOnboardingStep };
