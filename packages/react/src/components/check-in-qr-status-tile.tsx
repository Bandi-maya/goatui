"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CheckInQrStatusTileProps extends Base {
  /** waiting for a scan, scanned, or expired. */
  status: "waiting" | "scanned" | "expired";
  /** Scan time text, for example "8:52 am". Used when scanned. */
  scannedAt?: string;
}

/** Check-in QR status tile. Says Waiting for scan, Checked in or QR expired. */
export const CheckInQrStatusTile = React.forwardRef<HTMLDivElement, CheckInQrStatusTileProps>(({ status, scannedAt, className, label, ...props }, ref) => {
  const text = { waiting: "Waiting for scan", scanned: "Checked in", expired: "QR expired" } as const;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Check-in"}</p>
      <p className="m-0 mt-1 flex items-center gap-2 text-base font-bold text-foreground">
        <span aria-hidden className={cn("h-2.5 w-2.5 shrink-0 rounded-full", status === "scanned" ? "bg-success" : status === "waiting" ? "bg-warning" : "bg-destructive")} />
        {text[status]}
      </p>
      {status === "scanned" && scannedAt && <p className="m-0 text-xs tabular-nums text-muted-foreground">Scanned at {scannedAt}</p>}
    </div>
  );
});
CheckInQrStatusTile.displayName = "CheckInQrStatusTile";
