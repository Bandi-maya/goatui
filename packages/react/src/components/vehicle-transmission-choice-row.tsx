"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface VehicleTransmissionChoiceRowProps extends Base {
  value: "manual" | "automatic";
  onValueChange?: (value: "manual" | "automatic") => void;
}

/** Vehicle transmission choice row. Two radio buttons, Manual and Automatic. */
export const VehicleTransmissionChoiceRow = React.forwardRef<HTMLDivElement, VehicleTransmissionChoiceRowProps>(({ value, onValueChange, className, label, ...props }, ref) => {
  return (
    <div ref={ref} role="radiogroup" aria-label={label ?? "Transmission"} className={cn("box-border flex w-full max-w-md items-center gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <span className="w-0 min-w-0 flex-1 text-sm font-semibold text-foreground">{label ?? "Transmission"}</span>
      {(["manual", "automatic"] as const).map((o) => <button key={o} type="button" role="radio" aria-checked={value === o} onClick={() => onValueChange?.(o)} className={cn("h-8 shrink-0 appearance-none rounded-full border px-3 text-xs font-semibold text-foreground active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", value === o ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-muted")}>{o === "manual" ? "Manual" : "Automatic"}</button>)}
    </div>
  );
});
VehicleTransmissionChoiceRow.displayName = "VehicleTransmissionChoiceRow";
