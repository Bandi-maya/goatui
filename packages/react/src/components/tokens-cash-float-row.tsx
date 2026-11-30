"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TokensCashFloatRowProps extends Base {
  /** Market tokens in the till. */
  tokens: number;
  /** Cash float in whole units, for example 120. */
  cash: number;
  /** Cash the vendor wants to start with. */
  target: number;
  /** Currency symbol. Defaults to "$". */
  currency?: string;
}

/** Tokens and cash float row. Says Float ready or how much cash is short. */
export const TokensCashFloatRow = React.forwardRef<HTMLDivElement, TokensCashFloatRowProps>(({ tokens, cash, target, currency = "$", className, label, ...props }, ref) => {
  const short = Math.max(0, target - cash);
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-sm font-semibold text-foreground">{label ?? "Float"}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{tokens} {tokens === 1 ? "token" : "tokens"} · {currency}{cash.toFixed(2)} cash</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", short > 0 ? "bg-warning/20" : "bg-success/15")}>{short > 0 ? `${currency}${short.toFixed(2)} short` : "Float ready"}</span>
    </div>
  );
});
TokensCashFloatRow.displayName = "TokensCashFloatRow";
