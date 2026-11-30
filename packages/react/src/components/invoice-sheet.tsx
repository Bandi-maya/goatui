"use client";

import * as React from "react";
import { money, paper, PrintButton } from "../lib/doc-kit";
import { cn } from "../lib/utils";

export interface InvoiceLine {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceSheetProps {
  number: string;
  issued: string;
  due: string;
  from: { name: string; address?: string };
  to: { name: string; address?: string };
  lines: readonly InvoiceLine[];
  /** Tax rate as a fraction, for example 0.18. Default 0. */
  taxRate?: number;
  /** Flat discount in currency units. Default 0. */
  discount?: number;
  currency?: string;
  notes?: string;
  /** Called by Print. Defaults to window.print. */
  onPrint?: () => void;
  className?: string;
}

/** Invoice document. Subtotal, discount, tax and total are computed from the lines. */
function InvoiceSheet({ number, issued, due, from, to, lines, taxRate = 0, discount = 0, currency = "USD", notes, onPrint, className }: InvoiceSheetProps) {
  const subtotal = lines.reduce((s, l) => s + l.quantity * l.unitPrice, 0);
  const taxable = Math.max(0, subtotal - discount);
  const tax = taxable * taxRate;
  const total = taxable + tax;
  const m = (n: number) => money(n, currency);
  return (
    <article aria-label={`Invoice ${number}`} className={cn("mx-auto w-full max-w-2xl rounded-lg p-8", paper, className)}>
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div><h2 className="text-2xl font-bold">Invoice</h2><p className="text-sm text-muted-foreground">No. {number}</p></div>
        <dl className="text-right text-sm"><div><dt className="inline text-muted-foreground">Issued </dt><dd className="inline">{issued}</dd></div><div><dt className="inline text-muted-foreground">Due </dt><dd className="inline font-semibold">{due}</dd></div></dl>
      </header>
      <div className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
        <address className="not-italic"><strong className="block text-muted-foreground">From</strong>{from.name}<br />{from.address}</address>
        <address className="not-italic"><strong className="block text-muted-foreground">Bill to</strong>{to.name}<br />{to.address}</address>
      </div>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b border-border text-muted-foreground"><th scope="col" className="py-2">Description</th><th scope="col" className="py-2 text-right">Qty</th><th scope="col" className="py-2 text-right">Unit</th><th scope="col" className="py-2 text-right">Amount</th></tr></thead>
          <tbody>
            {lines.map((l) => <tr key={l.id} className="border-b border-border"><td className="py-2">{l.description}</td><td className="py-2 text-right tabular-nums">{l.quantity}</td><td className="py-2 text-right tabular-nums">{m(l.unitPrice)}</td><td className="py-2 text-right tabular-nums">{m(l.quantity * l.unitPrice)}</td></tr>)}
          </tbody>
        </table>
      </div>
      <dl className="mt-4 ml-auto w-full max-w-xs space-y-1 text-sm">
        <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{m(subtotal)}</dd></div>
        {discount > 0 && <div className="flex justify-between"><dt>Discount</dt><dd className="tabular-nums">-{m(discount)}</dd></div>}
        {taxRate > 0 && <div className="flex justify-between"><dt>Tax ({Math.round(taxRate * 1000) / 10}%)</dt><dd className="tabular-nums">{m(tax)}</dd></div>}
        <div className="flex justify-between border-t border-foreground pt-1 text-base font-bold"><dt>Total due</dt><dd className="tabular-nums">{m(total)}</dd></div>
      </dl>
      {notes && <p className="mt-6 text-sm text-muted-foreground">{notes}</p>}
      <div className="mt-6 flex justify-end"><PrintButton onPrint={onPrint} label="Print invoice" /></div>
    </article>
  );
}

export { InvoiceSheet };
