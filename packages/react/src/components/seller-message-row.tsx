"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SellerMessageRowProps extends Base {
  seller: string;
  /** Message preview. */
  preview: string;
  /** Time text. */
  time?: string;
  /** True when the buyer has not read it. */
  unread?: boolean;
  onReply?: () => void;
}

/** Seller message row. Says New when unread. */
export const SellerMessageRow = React.forwardRef<HTMLDivElement, SellerMessageRowProps>(({ seller, preview, time, unread, onReply, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 flex items-center gap-2 text-sm font-semibold text-foreground"><span className="truncate">{label ?? seller}</span>{unread && <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground shrink-0 bg-primary/10">New</span>}</p>
        <p className="m-0 truncate text-xs text-muted-foreground">{preview}</p>
        {time && <p className="m-0 text-xs tabular-nums text-muted-foreground">{time}</p>}
      </div>
      {onReply && <button type="button" onClick={onReply} aria-label={`Reply to ${seller}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Reply</button>}
    </div>
  );
});
SellerMessageRow.displayName = "SellerMessageRow";
