"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type ScanState = "idle" | "scanning" | "valid" | "invalid" | "already-used";

export interface CheckInScannerFrameProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onReset"> {
  state?: ScanState;
  attendeeName?: string;
  ticketType?: string;
  /** Error or detail line for invalid/already-used states. */
  detail?: string;
  onReset?: () => void;
  resetLabel?: string;
  cameraLabel?: string;
}

const MESSAGES: Record<ScanState, { text: string; tone: string }> = {
  idle: { text: "Point the camera at a ticket code", tone: "text-muted-foreground" },
  scanning: { text: "Scanning", tone: "text-muted-foreground" },
  valid: { text: "Checked in", tone: "text-success" },
  invalid: { text: "Invalid ticket", tone: "text-destructive" },
  "already-used": { text: "Already checked in", tone: "text-warning" },
};

/** Door check-in scanner frame: viewfinder with corner marks, scan state and result banner. */
export const CheckInScannerFrame = React.forwardRef<HTMLDivElement, CheckInScannerFrameProps>(function CheckInScannerFrame(
  { className, state = "idle", attendeeName, ticketType, detail, onReset, resetLabel = "Scan next", cameraLabel = "Camera viewfinder", ...props }, ref
) {
  const msg = MESSAGES[state];
  const corner = cn("absolute size-6 border-foreground/70",
    state === "valid" && "border-success", state === "invalid" && "border-destructive", state === "already-used" && "border-warning");
  return (
    <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
      <div role="img" aria-label={cameraLabel} className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-muted">
        <span aria-hidden className={cn(corner, "start-4 top-4 border-s-2 border-t-2 rounded-ss-lg")} />
        <span aria-hidden className={cn(corner, "end-4 top-4 border-e-2 border-t-2 rounded-se-lg")} />
        <span aria-hidden className={cn(corner, "start-4 bottom-4 border-s-2 border-b-2 rounded-es-lg")} />
        <span aria-hidden className={cn(corner, "end-4 bottom-4 border-e-2 border-b-2 rounded-ee-lg")} />
        {state === "scanning" && (
          <span aria-hidden className="absolute inset-x-6 top-1/2 h-0.5 -translate-y-1/2 animate-pulse bg-primary" />
        )}
        <div className="absolute inset-x-0 bottom-0 bg-background/90 p-3 text-center backdrop-blur-sm">
          <p className={cn("text-sm font-semibold", msg.tone)}>{msg.text}</p>
          {attendeeName && state !== "idle" && state !== "scanning" && (
            <p className="text-xs text-foreground">{attendeeName}{ticketType && ` · ${ticketType}`}</p>
          )}
          {detail && (state === "invalid" || state === "already-used") && <p className="text-xs text-muted-foreground">{detail}</p>}
        </div>
      </div>
      {onReset && state !== "idle" && state !== "scanning" && (
        <button type="button" onClick={onReset} className={cn("mt-3 min-h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
          {resetLabel}
        </button>
      )}
    </div>
  );
});
