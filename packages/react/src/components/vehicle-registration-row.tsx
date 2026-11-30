"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface VehicleRegistrationRowProps extends Base {
  /** Registration text, shown as given. */
  registration: string;
  /** Make and model text. */
  vehicle?: string;
}

/** Vehicle registration row. */
export const VehicleRegistrationRow = React.forwardRef<HTMLDivElement, VehicleRegistrationRowProps>(({ registration, vehicle, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Vehicle"}</p>
        {vehicle && <p className="m-0 break-words text-sm text-foreground">{vehicle}</p>}
      </div>
      <span className="shrink-0 rounded-md border border-border bg-muted px-2 py-1 font-mono text-sm font-bold uppercase tracking-wider text-foreground">{registration}</span>
    </div>
  );
});
VehicleRegistrationRow.displayName = "VehicleRegistrationRow";
