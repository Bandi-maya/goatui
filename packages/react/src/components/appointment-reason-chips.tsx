"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ReasonOption {
  label: string;
  duration?: string;
}

export interface AppointmentReasonChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  reasons?: ReasonOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

const DEMO: ReasonOption[] = [
  { label: "Vaccination", duration: "15 min" },
  { label: "Skin check", duration: "20 min" },
  { label: "Limping", duration: "30 min" },
  { label: "Dental", duration: "20 min" },
];

/** Appointment reason chips: single-select visit reason with typical duration. */
export const AppointmentReasonChips = React.forwardRef<HTMLDivElement, AppointmentReasonChipsProps>(function AppointmentReasonChips(
  { className, reasons = DEMO, value, defaultValue = "Skin check", onValueChange, ...props }, ref
) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(defaultValue);
  const selected = isControlled ? value : internal;
  const choose = (label: string) => {
    if (!isControlled) setInternal(label);
    onValueChange?.(label);
  };
  return (
    <div ref={ref} className={cn("flex w-full flex-wrap gap-1.5", className)} role="radiogroup" aria-label="Appointment reason" {...props}>
      {reasons.map((r) => {
        const active = r.label === selected;
        return (
          <button
            key={r.label}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => choose(r.label)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs transition-colors duration-150 ease-out motion-reduce:transition-none",
              active ? "border-primary bg-primary/10 font-medium text-primary" : "border-border bg-background text-muted-foreground hover:text-foreground",
              FOCUS_RING
            )}
          >
            <span className="break-words">{r.label}</span>
            {r.duration && <span className={cn("ml-1.5 tabular-nums", active ? "text-primary/70" : "text-muted-foreground/70")}>{r.duration}</span>}
          </button>
        );
      })}
    </div>
  );
});
