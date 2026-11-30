"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MatchSide { label: string; amount: number }
export interface InvoiceMatchRowProps {
  invoice: string;
  vendor: string;
  /** Invoice, purchase order and receipt amounts, for a three-way match. */
  invoiceAmount: number;
  poAmount: number;
  receiptAmount: number;
  /** Differences up to this amount count as matched. Default 0. */
  tolerance?: number;
  currency?: string;
  locale?: string;
  className?: string;
}

/** Three-way match. Says "Matched" or names which document disagrees and by how much. */
function InvoiceMatchRow({ invoice, vendor, invoiceAmount, poAmount, receiptAmount, tolerance = 0, currency = "USD", locale = "en-US", className }: InvoiceMatchRowProps) {
  const f = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
  const sides: MatchSide[] = [{ label: "Purchase order", amount: poAmount }, { label: "Receipt", amount: receiptAmount }];
  const bad = sides.filter((s) => Math.abs(s.amount - invoiceAmount) > tolerance);
  return (
    <div className={cn("rounded-2xl border bg-card p-3 text-card-foreground", bad.length ? "border-destructive" : "border-border", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2"><div><p className="text-sm font-medium text-foreground">{invoice}</p><p className="text-xs text-muted-foreground">{vendor}</p></div>
        <p role="status" className={cn("text-sm font-medium", bad.length ? "text-destructive" : "text-success")}>{bad.length ? "Mismatch" : "Matched"}</p></div>
      <dl className="mt-2 grid grid-cols-3 gap-2 text-xs"><div><dt className="text-muted-foreground">Invoice</dt><dd className="tabular-nums text-foreground">{f(invoiceAmount)}</dd></div>{sides.map((s) => <div key={s.label}><dt className="text-muted-foreground">{s.label}</dt><dd className="tabular-nums text-foreground">{f(s.amount)}</dd></div>)}</dl>
      {bad.length > 0 && <p className="mt-2 text-xs text-destructive">{bad.map((s) => `${s.label} differs by ${f(Math.abs(s.amount - invoiceAmount))}`).join(". ")}.</p>}
    </div>
  );
}

export { InvoiceMatchRow };
