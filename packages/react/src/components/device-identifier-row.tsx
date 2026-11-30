"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DeviceIdentifierRowProps extends Base {
  device: string;
  /** Last four characters of the IMEI. The full number is never shown. */
  imeiLast4: string;
  /** Last four characters of the serial number. */
  serialLast4?: string;
}

/** Device identifier row. Only the last four characters show. */
export const DeviceIdentifierRow = React.forwardRef<HTMLDivElement, DeviceIdentifierRowProps>(({ device, imeiLast4, serialLast4, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? device}</p>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">IMEI ending {imeiLast4}{serialLast4 ? ` \u00b7 serial ending ${serialLast4}` : ""}</p>
    </div>
  </div>
));
DeviceIdentifierRow.displayName = "DeviceIdentifierRow";
