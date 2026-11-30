"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, pillButton, useControllable } from "../lib/ins-utils";

export interface IncidentDetails {
  date: string;
  location: string;
  description: string;
}

export interface IncidentReportStepProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange" | "defaultValue"> {
  step?: number;
  totalSteps?: number;
  value?: IncidentDetails;
  defaultValue?: IncidentDetails;
  onValueChange?: (value: IncidentDetails) => void;
  onNext?: (value: IncidentDetails) => void;
  onBack?: () => void;
}

const EMPTY: IncidentDetails = { date: "", location: "", description: "" };
const field = cn("mt-1 block min-h-11 w-full rounded-xl border border-border bg-secondary px-3 py-2 text-sm font-normal text-secondary-foreground", focusRing);

/** One step of an incident report form. Next stays off until date and description are filled. */
const IncidentReportStep = React.forwardRef<HTMLDivElement, IncidentReportStepProps>(({ step = 1, totalSteps = 3, value, defaultValue = EMPTY, onValueChange, onNext, onBack, className, ...props }, ref) => {
  const [v, setV] = useControllable(value, defaultValue, onValueChange);
  const ok = v.date.trim() !== "" && v.description.trim() !== "";
  return (
    <form ref={ref as React.Ref<HTMLFormElement>} aria-label="Incident report" onSubmit={(e) => { e.preventDefault(); if (ok) onNext?.(v); }} className={cn(cardShell, "max-w-[400px]", className)} {...(props as React.FormHTMLAttributes<HTMLFormElement>)}>
      <span className="text-xs text-muted-foreground">Step {step} of {totalSteps}</span>
      <strong className="block text-sm">What happened</strong>
      <label className="mt-3 block text-sm font-bold">Date of incident<input type="date" value={v.date} onChange={(e) => setV({ ...v, date: e.target.value })} className={field} /></label>
      <label className="mt-3 block text-sm font-bold">Location<input type="text" value={v.location} onChange={(e) => setV({ ...v, location: e.target.value })} className={field} /></label>
      <label className="mt-3 block text-sm font-bold">Description<textarea rows={3} value={v.description} onChange={(e) => setV({ ...v, description: e.target.value })} className={field} /></label>
      <div className="mt-4 flex gap-2">
        {onBack ? <button type="button" onClick={onBack} className={cn(pillButton, "flex-1 bg-secondary text-secondary-foreground")}>Back</button> : null}
        <button type="submit" disabled={!ok} className={cn(pillButton, "flex-1 bg-primary text-primary-foreground disabled:opacity-50")}>Next</button>
      </div>
    </form>
  );
});
IncidentReportStep.displayName = "IncidentReportStep";

export { IncidentReportStep };
