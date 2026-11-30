"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ReceiptVaultItemRowProps extends Base {
  item: string;
  /** Store and date text. */
  detail?: string;
  /** Price text, for example "$899.00". */
  amount?: string;
  /** True when a receipt file is saved. */
  hasFile: boolean;
  onOpen?: () => void;
}

/** Receipt vault item. Says Receipt saved or No receipt. */
export const ReceiptVaultItemRow = React.forwardRef<HTMLDivElement, ReceiptVaultItemRowProps>(({ item, detail, amount, hasFile, onOpen, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? item}</p>
        {(detail || amount) && <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{[detail, amount].filter(Boolean).join(" · ")}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", hasFile ? "bg-success/15" : "bg-warning/20")}>{hasFile ? "Receipt saved" : "No receipt"}</span>
      {onOpen && hasFile && <button type="button" onClick={onOpen} aria-label={`Open receipt for ${item}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Open</button>}
    </div>
  );
});
ReceiptVaultItemRow.displayName = "ReceiptVaultItemRow";
