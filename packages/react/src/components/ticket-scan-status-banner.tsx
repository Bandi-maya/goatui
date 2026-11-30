"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type ScanStatus = "ready" | "scanning" | "valid" | "used" | "invalid";
export interface TicketScanStatusBannerProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  status: ScanStatus;
  /** Extra line, for example the holder or the time it was used. */
  detail?: string;
  /** Replaces the default message. */
  message?: string;
}

const MSG: Record<ScanStatus, string> = { ready: "Ready to scan", scanning: "Scanning", valid: "Valid ticket", used: "Already used", invalid: "Not valid" };
const MARK: Record<ScanStatus, string> = { ready: "\u25cb", scanning: "\u2026", valid: "\u2713", used: "!", invalid: "\u2715" };
const TONE: Record<ScanStatus, string> = { ready: "border-border bg-muted text-foreground", scanning: "border-border bg-muted text-foreground", valid: "border-success bg-success/15 text-success", used: "border-warning bg-warning/15 text-warning", invalid: "border-destructive bg-destructive/15 text-destructive" };

/** Gate scan result banner. The result is a word and a mark, not only a color. */
export const TicketScanStatusBanner = React.forwardRef<HTMLDivElement, TicketScanStatusBannerProps>(({ status, detail, message, className, label, ...props }, ref) => (
  <div ref={ref} role={status === "invalid" || status === "used" ? "alert" : "status"} aria-label={label} className={cn("box-border flex w-full max-w-md items-center gap-3 rounded-xl border p-3", TONE[status], className)} {...props}>
    <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-current text-lg font-bold">{MARK[status]}</span>
    <div className="min-w-0"><p className="m-0 text-base font-bold">{message ?? MSG[status]}</p>{detail && <p className="m-0 text-xs text-foreground">{detail}</p>}</div>
  </div>
));
TicketScanStatusBanner.displayName = "TicketScanStatusBanner";
