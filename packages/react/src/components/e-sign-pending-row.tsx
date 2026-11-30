"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ESignPendingRowProps extends Base {
  document: string;
  /** Signers who have not signed yet. Zero means signed. */
  pending: number;
  onRemind?: () => void;
}

/** E-sign row. Says Signed or Waiting for N signers. */
export const ESignPendingRow = React.forwardRef<HTMLDivElement, ESignPendingRowProps>(({ document, pending, onRemind, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? document}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", pending === 0 ? "bg-success/15" : "bg-warning/20")}>{pending === 0 ? "Signed" : `Waiting for ${pending} ${pending === 1 ? "signer" : "signers"}`}</span>
      {onRemind && pending > 0 && <button type="button" onClick={onRemind} aria-label={`Remind signers of ${document}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Remind</button>}
    </div>
  );
});
ESignPendingRow.displayName = "ESignPendingRow";
