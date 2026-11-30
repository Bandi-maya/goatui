"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CondolenceBookTotalRowProps extends Base {
  /** Number of messages. */
  count: number;
  onOpen?: () => void;
}

/** Condolence book row with a message count and a Read messages button. */
export const CondolenceBookTotalRow = React.forwardRef<HTMLDivElement, CondolenceBookTotalRowProps>(({ count, onOpen, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "Condolence book"}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{count} {count === 1 ? "message" : "messages"}</p>
      </div>
      {onOpen && <button type="button" onClick={onOpen} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Read messages</button>}
    </div>
  );
});
CondolenceBookTotalRow.displayName = "CondolenceBookTotalRow";
