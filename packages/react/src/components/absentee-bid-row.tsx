"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AbsenteeBidRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "title"> {
  lot: string;
  title: string;
  /** Your left bid. */
  amount: number;
  status: "placed" | "leading" | "outbid" | "won" | "lost";
  currency?: string;
  onEdit?: () => void;
  onCancel?: () => void;
}

const STEPS = ["Left", "Live", "Result"];
const WORD: Record<string, string> = { placed: "Left, waiting for the sale", leading: "Leading now", outbid: "Outbid", won: "Won", lost: "Lost" };
const stage = (s: string) => (s === "placed" ? 0 : s === "leading" || s === "outbid" ? 1 : 2);
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A bid left before the sale. Lot, title, your amount, a three step track (Left, Live, Result) showing how far it has got, and the status in words. Edit and Cancel appear only while the bid is still just left. */
const AbsenteeBidRow = React.forwardRef<HTMLLIElement, AbsenteeBidRowProps>(({ lot, title, amount, status, currency = "$", onEdit, onCancel, className, ...props }, ref) => {
  const st = stage(status);
  return (
    <li ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="min-w-0 break-words text-sm font-semibold text-foreground">Lot {lot}: {title}</p><p className="shrink-0 text-base font-semibold tabular-nums text-foreground">{currency}{amount.toLocaleString("en-US")}</p></div>
      <ol aria-hidden className="mt-2 flex gap-1">{STEPS.map((s, k) => <li key={s} className={cn("flex-1 rounded-sm border-2 border-foreground py-0.5 text-center text-xs font-semibold", k <= st ? "bg-foreground text-background" : "text-muted-foreground")}>{s}</li>)}</ol>
      <p className="mt-1 text-sm font-semibold text-foreground">{(status === "outbid" || status === "lost") && <span aria-hidden className="mr-1 rounded-md bg-foreground px-1 text-background">!</span>}{WORD[status]}</p>
      {status === "placed" && (onEdit || onCancel) && <div className="mt-2 flex gap-2">{onEdit && <button type="button" onClick={onEdit} className={cn("min-h-10 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground", focus)}>Edit bid</button>}{onCancel && <button type="button" onClick={onCancel} className={cn("min-h-10 rounded-md border-2 border-border px-3 text-sm font-semibold text-foreground", focus)}>Cancel bid</button>}</div>}
    </li>
  );
});
AbsenteeBidRow.displayName = "AbsenteeBidRow";

export { AbsenteeBidRow };
