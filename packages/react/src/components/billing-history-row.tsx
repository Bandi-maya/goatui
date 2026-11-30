"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const money = (n: number, currency: string, locale: string) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
export type BillingStatus = "paid" | "pending" | "failed" | "refunded";
const STATUS: Record<BillingStatus, { text: string; cls: string }> = { paid: { text: "Paid", cls: "bg-success/15 text-success" }, pending: { text: "Pending", cls: "bg-muted text-foreground" }, failed: { text: "Failed", cls: "bg-destructive/15 text-destructive" }, refunded: { text: "Refunded", cls: "bg-muted text-muted-foreground" } };
export interface BillingHistoryRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  /** Date text. */
  date: string;
  description: string;
  amount: number;
  status: BillingStatus;
  /** Receipt link. Shows Receipt when set. */
  receiptHref?: string;
  /** Retry action for failed payments. */
  onRetry?: () => void;
  currency?: string;
  locale?: string;
}

/** Billing history line with amount, status in text and a receipt or retry action. */
export const BillingHistoryRow = React.forwardRef<HTMLDivElement, BillingHistoryRowProps>(({ date, description, amount, status, receiptHref, onRetry, currency = "USD", locale = "en-US", className, label, ...props }, ref) => (
  <div ref={ref} aria-label={label} className={cn("box-border flex w-full max-w-lg items-center gap-3 border-b border-border py-2.5", className)} {...props}>
    <div className="grid min-w-0 flex-1"><span className="truncate text-sm text-foreground">{description}</span><span className="text-xs text-muted-foreground">{date}</span></div>
    <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{money(amount, currency, locale)}</span>
    <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold", STATUS[status].cls)}>{STATUS[status].text}</span>
    {status === "failed" && onRetry ? <button type="button" onClick={onRetry} className="h-7 shrink-0 appearance-none rounded-md border border-border bg-transparent px-2 text-xs font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Retry</button> : receiptHref ? <a href={receiptHref} aria-label={`Receipt for ${description}`} className="shrink-0 rounded text-xs font-semibold text-primary no-underline hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Receipt</a> : null}
  </div>
));
BillingHistoryRow.displayName = "BillingHistoryRow";
