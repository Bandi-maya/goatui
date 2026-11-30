"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar, TickIcon } from "../lib/select-shared";

export interface SplitBillRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  name?: string;
  avatarUrl?: string;
  /** What they owe, e.g. "$23.40". */
  amount?: string;
  /** Items they're covering. */
  items?: string[];
  paid?: boolean;
  onTogglePaid?: (paid: boolean) => void;
}

/** Split bill row: one person's share of the bill with a paid toggle. */
export const SplitBillRow = React.forwardRef<HTMLDivElement, SplitBillRowProps>(function SplitBillRow(
  { className, name, avatarUrl, amount, items, paid = false, onTogglePaid, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3.5 text-card-foreground", className)} {...props}>
      {avatarUrl ? <img alt="" src={avatarUrl} className="size-9 shrink-0 rounded-full bg-muted object-cover" /> : <InitialsAvatar name={name ?? "?"} size={36} />}
      <div className="min-w-0 flex-1">
        <p className={cn("truncate text-sm font-medium", paid ? "text-muted-foreground line-through" : "text-foreground")}>{name}</p>
        {items && items.length > 0 && <p className="truncate text-xs text-muted-foreground">{items.join(", ")}</p>}
      </div>
      {amount && <p className={cn("shrink-0 text-sm font-semibold tabular-nums", paid ? "text-muted-foreground" : "text-foreground")}>{amount}</p>}
      <button
        type="button"
        role="checkbox"
        aria-checked={paid}
        aria-label={`Mark ${name ?? "share"} as paid`}
        onClick={() => onTogglePaid?.(!paid)}
        className={cn(
          "flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 ease-out motion-reduce:transition-none",
          paid ? "border-success bg-success text-success-foreground" : "border-border text-transparent",
          FOCUS_RING
        )}
      >
        <TickIcon size={11} />
      </button>
    </div>
  );
});
