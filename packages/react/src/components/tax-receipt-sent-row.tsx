"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TaxReceiptSentRowProps extends Base {
  donor: string;
  /** True once the receipt went out. */
  sent: boolean;
  /** Send date text. */
  sentOn?: string;
  onSend?: () => void;
}

/** Tax receipt row. Says Sent or Not sent. */
export const TaxReceiptSentRow = React.forwardRef<HTMLDivElement, TaxReceiptSentRowProps>(({ donor, sent, sentOn, onSend, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? donor}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{sent ? (sentOn ? `Sent ${sentOn}` : "Sent") : "Not sent"}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", sent ? "bg-success/15" : "bg-warning/20")}>{sent ? "Sent" : "Not sent"}</span>
      {onSend && !sent && <button type="button" onClick={onSend} aria-label={`Send receipt to ${donor}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Send</button>}
    </div>
  );
});
TaxReceiptSentRow.displayName = "TaxReceiptSentRow";
