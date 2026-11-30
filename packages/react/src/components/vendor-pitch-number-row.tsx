"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface VendorPitchNumberRowProps extends Base {
  vendor: string;
  /** Pitch number, for example "B14". */
  pitch: string;
  /** Where the pitch is, for example "Near the east gate". */
  location?: string;
}

/** Vendor pitch number row. Says Pitch and the number. */
export const VendorPitchNumberRow = React.forwardRef<HTMLDivElement, VendorPitchNumberRowProps>(({ vendor, pitch, location, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? vendor}</p>
        {location && <p className="m-0 break-words text-xs text-muted-foreground">{location}</p>}
      </div>
      <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-muted tabular-nums">Pitch {pitch}</span>
    </div>
  );
});
VendorPitchNumberRow.displayName = "VendorPitchNumberRow";
