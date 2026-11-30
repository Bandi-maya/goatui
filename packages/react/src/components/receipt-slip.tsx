"use client";

import * as React from "react";
import { money, paper, PrintButton } from "../lib/doc-kit";
import { cn } from "../lib/utils";

export interface ReceiptItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface ReceiptSlipProps {
  merchant: string;
  date: string;
  items: readonly ReceiptItem[];
  /** Tax rate as a fraction. Default 0. */
  taxRate?: number;
  /** Payment method line, for example "Visa ending 4242". */
  payment?: string;
  currency?: string;
  onPrint?: () => void;
  className?: string;
}

/** Narrow till-style receipt with computed totals and a Print button. */
function ReceiptSlip({ merchant, date, items, taxRate = 0, payment, currency = "USD", onPrint, className }: ReceiptSlipProps) {
  const sub = items.reduce((s, i) => s + i.quantity * i.price, 0);
  const tax = sub * taxRate;
  const m = (n: number) => money(n, currency);
  return (
    <article aria-label={`Receipt from ${merchant}`} className={cn("mx-auto w-full max-w-xs rounded-md p-5 font-mono text-xs", paper, className)}>
      <h2 className="text-center text-base font-bold">{merchant}</h2>
      <p className="text-center text-muted-foreground">{date}</p>
      <ul className="my-3 space-y-1 border-y border-dashed border-border py-3">
        {items.map((i) => <li key={i.id} className="flex justify-between gap-2"><span>{i.quantity} x {i.name}</span><span className="tabular-nums">{m(i.quantity * i.price)}</span></li>)}
      </ul>
      <dl className="space-y-1">
        <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{m(sub)}</dd></div>
        {taxRate > 0 && <div className="flex justify-between"><dt>Tax</dt><dd className="tabular-nums">{m(tax)}</dd></div>}
        <div className="flex justify-between text-sm font-bold"><dt>Total</dt><dd className="tabular-nums">{m(sub + tax)}</dd></div>
      </dl>
      {payment && <p className="mt-3 text-center text-muted-foreground">Paid with {payment}</p>}
      <p className="mt-3 text-center">Thank you</p>
      <div className="mt-3 flex justify-center"><PrintButton onPrint={onPrint} label="Print receipt" /></div>
    </article>
  );
}

export { ReceiptSlip };
