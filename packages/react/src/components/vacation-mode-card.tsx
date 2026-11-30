"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

const BEHAVIORS = [
  "Locks arm at night",
  "Lights mimic presence",
  "Thermostat holds 26C",
];

/** Arm away mode: status card listing what the home does while you are gone. */
export interface VacationModeCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  behaviors?: string[];
  defaultArmed?: boolean;
  onChange?: (armed: boolean) => void;
}

export const VacationModeCard = React.forwardRef<HTMLDivElement, VacationModeCardProps>(
  function VacationModeCard(
    { className, behaviors = BEHAVIORS, defaultArmed = false, onChange, ...props },
    ref
  ) {
    const [armed, setArmed] = React.useState(defaultArmed);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)] transition-colors",
          armed ? "border-success" : "border-border",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-serif text-lg text-foreground">Away mode</h4>
          <span
            role="status"
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em]",
              armed ? "bg-success/10 text-success" : "bg-border text-muted-foreground"
            )}
          >
            {armed ? "Armed" : "Off"}
          </span>
        </div>
        <ul className="mt-2.5 space-y-1.5">
          {behaviors.map((b) => (
            <li key={b} className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckIcon className={cn("h-3.5 w-3.5", armed ? "text-success" : "text-border")} aria-hidden="true" />
              {b}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            const next = !armed;
            setArmed(next);
            onChange?.(next);
          }}
          className={cn(
            "mt-3 w-full rounded-md border px-3 py-2 text-sm font-medium",
            armed
              ? "border-border bg-transparent text-foreground"
              : "border-primary bg-primary text-primary-foreground"
          )}
        >
          {armed ? "Disarm" : "Arm away mode"}
        </button>
      </div>
    );
  }
);

export default VacationModeCard;
