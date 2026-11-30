"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type CallOutcome = "connected" | "voicemail" | "no-answer" | "missed";
export interface CallLogRowProps extends Omit<LoaderBaseProps, "children"> {
  name: string;
  direction: "inbound" | "outbound";
  outcome: CallOutcome;
  /** Seconds. Ignored unless connected. */
  duration?: number;
  time: string;
  onCallBack?: () => void;
}

const OUT: Record<CallOutcome, string> = { connected: "Connected", voicemail: "Voicemail", "no-answer": "No answer", missed: "Missed" };
const fmt = (s: number) => `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, "0")}s`;

/** Call log row with direction arrow, outcome and duration. */
export const CallLogRow = React.forwardRef<HTMLDivElement, CallLogRowProps>(({ name, direction, outcome, duration, time, onCallBack, className, label, ...props }, ref) => {
  const bad = outcome === "missed" || outcome === "no-answer";
  return (
    <div ref={ref} role="listitem" aria-label={label ?? `${direction} call, ${name}, ${OUT[outcome]}`} className={cn("box-border flex w-full max-w-md items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <span aria-hidden="true" className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-semibold", bad ? "bg-destructive/10 text-destructive" : "bg-success/10 text-success")}>{direction === "inbound" ? "\u2199" : "\u2197"}</span>
      <div className="grid min-w-0 flex-1 gap-0.5">
        <span className="truncate text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs text-muted-foreground">{OUT[outcome]}{outcome === "connected" && duration !== undefined ? `, ${fmt(duration)}` : ""}</span>
      </div>
      <span className="shrink-0 text-[11px] text-muted-foreground">{time}</span>
      {onCallBack && <button type="button" onClick={onCallBack} className="h-7 shrink-0 appearance-none rounded-lg border border-border bg-transparent px-2.5 text-xs font-semibold text-foreground transition-transform active:scale-95 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">Call back</button>}
    </div>
  );
});
CallLogRow.displayName = "CallLogRow";
