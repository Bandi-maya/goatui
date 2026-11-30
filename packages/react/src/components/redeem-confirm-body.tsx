"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const num = (n: number, locale: string) => new Intl.NumberFormat(locale).format(n);
export interface RedeemConfirmBodyProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  rewardName: string;
  cost: number;
  balance: number;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
  error?: string | null;
  locale?: string;
}

/** Body for a redeem confirmation sheet or dialog: cost, balance after, Confirm and Cancel. Does not render the sheet. */
export const RedeemConfirmBody = React.forwardRef<HTMLDivElement, RedeemConfirmBodyProps>(({ rewardName, cost, balance, onConfirm, onCancel, loading, error, locale = "en-US", className, label, ...props }, ref) => {
  const after = balance - cost;
  const enough = after >= 0;
  return (
    <div ref={ref} aria-label={label} className={cn("box-border grid w-full max-w-sm gap-3", className)} {...props}>
      <h3 className="m-0 text-base font-semibold text-foreground">Redeem {rewardName}?</h3>
      <dl className="m-0 grid gap-1 rounded-xl border border-border bg-card p-3 text-sm">
        <div className="flex justify-between"><dt className="text-muted-foreground">Cost</dt><dd className="m-0 tabular-nums text-foreground">{num(cost, locale)}</dd></div>
        <div className="flex justify-between"><dt className="text-muted-foreground">Balance now</dt><dd className="m-0 tabular-nums text-foreground">{num(balance, locale)}</dd></div>
        <div className="flex justify-between border-t border-border pt-1"><dt className="font-semibold text-foreground">Balance after</dt><dd className={cn("m-0 font-semibold tabular-nums", enough ? "text-foreground" : "text-destructive")}>{num(after, locale)}</dd></div>
      </dl>
      <p role="alert" className="m-0 min-h-4 text-xs text-destructive">{error ?? (enough ? "" : "Not enough points")}</p>
      <div className="flex gap-2"><button type="button" onClick={onCancel} className="h-10 flex-1 appearance-none rounded-lg border border-border bg-transparent text-sm font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Cancel</button><button type="button" disabled={!enough || loading} aria-busy={loading || undefined} onClick={onConfirm} className="h-10 flex-1 appearance-none rounded-lg border-0 bg-primary text-sm font-semibold text-primary-foreground active:scale-95 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">{loading ? "Redeeming" : "Confirm"}</button></div>
    </div>
  );
});
RedeemConfirmBody.displayName = "RedeemConfirmBody";
