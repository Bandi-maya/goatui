"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface BiometricsAppointmentRowProps extends Base {
  /** Date and time text. */
  when: string;
  location?: string;
  booked: boolean;
}

/** Biometrics appointment row. Says Booked or Not booked. */
export const BiometricsAppointmentRow = React.forwardRef<HTMLDivElement, BiometricsAppointmentRowProps>(({ when, location, booked, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "Biometrics"}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{[when, location].filter(Boolean).join(" · ")}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", booked ? "bg-success/15" : "bg-muted")}>{booked ? "Booked" : "Not booked"}</span>
    </div>
  );
});
BiometricsAppointmentRow.displayName = "BiometricsAppointmentRow";
