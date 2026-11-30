"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Switch, type SwitchProps } from "./switch";

export interface SwitchFieldProps extends Omit<SwitchProps, "children"> {
  label: React.ReactNode;
  description?: React.ReactNode;
  /** Put the switch before the text instead of after. */
  switchFirst?: boolean;
}

/** Settings row: label and helper text tied to a Switch. The whole row is the click target. */
const SwitchField = React.forwardRef<React.ElementRef<typeof Switch>, SwitchFieldProps>(
  ({ label, description, switchFirst = false, id, className, ...props }, ref) => {
    const auto = React.useId();
    const sid = id ?? auto;
    return (
      <div className={cn("flex items-center justify-between gap-4 rounded-xl border border-border p-3.5", switchFirst && "flex-row-reverse justify-end", className)}>
        <label htmlFor={sid} className="min-w-0 flex-1 cursor-pointer text-sm">
          <span className="block font-medium text-foreground">{label}</span>
          {description && <span id={`${sid}-d`} className="mt-0.5 block text-xs text-muted-foreground">{description}</span>}
        </label>
        <Switch ref={ref} id={sid} aria-describedby={description ? `${sid}-d` : undefined} {...props} />
      </div>
    );
  }
);
SwitchField.displayName = "SwitchField";

export { SwitchField };
