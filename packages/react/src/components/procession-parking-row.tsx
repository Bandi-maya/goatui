"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ProcessionParkingRowProps extends Base {
  /** Procession text. */
  procession: string;
  /** Parking text. */
  parking: string;
}

/** Procession and parking row. Both texts are shown as given. */
export const ProcessionParkingRow = React.forwardRef<HTMLDivElement, ProcessionParkingRowProps>(({ procession, parking, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs text-muted-foreground">{label ?? "Procession and parking"}</p>
      <p className="m-0 mt-1 break-words text-sm text-foreground"><span className="font-semibold">Procession: </span>{procession}</p>
      <p className="m-0 mt-1 break-words text-sm text-foreground"><span className="font-semibold">Parking: </span>{parking}</p>
    </div>
  );
});
ProcessionParkingRow.displayName = "ProcessionParkingRow";
