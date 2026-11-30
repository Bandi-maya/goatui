"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card, smallBtn } from "../lib/status-kit";

export type SwapStatus = "pending" | "approved" | "declined";
export interface SwapShift { who: string; when: string }

export interface ShiftSwapCardProps {
  offered: SwapShift;
  requested: SwapShift;
  status?: SwapStatus;
  note?: string;
  onApprove?: () => void;
  onDecline?: () => void;
  className?: string;
}

const words: Record<SwapStatus, string> = { pending: "Waiting for approval", approved: "Approved", declined: "Declined" };
const tone: Record<SwapStatus, string> = { pending: "text-warning", approved: "text-success", declined: "text-destructive" };

/** Two shifts changing hands. Approve and Decline settle the request and the result is shown in words. */
function ShiftSwapCard({ offered, requested, status = "pending", note, onApprove, onDecline, className }: ShiftSwapCardProps) {
  const [inner, setInner] = React.useState(status);
  React.useEffect(() => setInner(status), [status]);
  const done = inner !== "pending";
  return (
    <section aria-label="Shift swap request" className={cn(card, "w-full max-w-md", className)}>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-sm">
        <div><p className="text-xs text-muted-foreground">{offered.who} gives</p><p className="font-medium text-foreground">{offered.when}</p></div>
        <span aria-hidden className="text-muted-foreground">&#8644;</span>
        <div><p className="text-xs text-muted-foreground">{requested.who} gives</p><p className="font-medium text-foreground">{requested.when}</p></div>
      </div>
      {note && <p className="mt-3 text-sm text-muted-foreground">{note}</p>}
      <p role="status" className={cn("mt-3 text-sm font-medium", tone[inner])}>{words[inner]}</p>
      {!done && (
        <div className="mt-2 flex gap-2">
          <button type="button" className={cn(smallBtn, "bg-primary text-primary-foreground hover:bg-primary")} onClick={() => { setInner("approved"); onApprove?.(); }}>Approve swap</button>
          <button type="button" className={cn(smallBtn, "border border-border")} onClick={() => { setInner("declined"); onDecline?.(); }}>Decline</button>
        </div>
      )}
    </section>
  );
}

export { ShiftSwapCard };
