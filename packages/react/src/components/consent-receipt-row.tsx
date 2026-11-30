"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { smallBtn } from "../lib/status-kit";

export interface ConsentReceiptRowProps {
  purpose: string;
  /** What was decided. */
  granted: boolean;
  /** When it happened, as display text. */
  time: string;
  /** Where it happened, for example "Cookie banner" or "Settings". */
  source?: string;
  /** Receipt id for support. */
  receiptId?: string;
  /** Shown while granted. Withdrawing calls this and flips the row. */
  onWithdraw?: () => void;
  className?: string;
}

/** One record of a consent decision, with a Withdraw action while consent is active. */
function ConsentReceiptRow({ purpose, granted, time, source, receiptId, onWithdraw, className }: ConsentReceiptRowProps) {
  const [on, setOn] = React.useState(granted);
  return (
    <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-border bg-card px-4 py-2 text-card-foreground", className)}>
      <div className="min-w-0 flex-1"><p className="text-sm font-medium">{purpose}</p><p className="text-xs text-muted-foreground">{time}{source && `, ${source}`}{receiptId && ` · ${receiptId}`}</p></div>
      <span className={cn("text-sm font-semibold", on ? "text-success" : "text-muted-foreground")}>{on ? "Granted" : "Withdrawn"}</span>
      {on && <button type="button" className={smallBtn} aria-label={`Withdraw consent for ${purpose}`} onClick={() => { setOn(false); onWithdraw?.(); }}>Withdraw</button>}
    </div>
  );
}

export { ConsentReceiptRow };
