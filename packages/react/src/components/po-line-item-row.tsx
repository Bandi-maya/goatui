"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PoLine { id: string; description: string; quantity: number; unitPrice: number }
export interface PoLineItemRowProps {
  line: PoLine;
  currency?: string;
  locale?: string;
  onChange?: (line: PoLine) => void;
  onRemove?: (id: string) => void;
  className?: string;
}

const field = "min-h-11 rounded-lg border border-border bg-background px-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Editable purchase order line. Quantity and price are validated (whole quantity of at least 1, price not negative) and the line total follows. */
function PoLineItemRow({ line, currency = "USD", locale = "en-US", onChange, onRemove, className }: PoLineItemRowProps) {
  const [cur, setCur] = React.useState(line);
  React.useEffect(() => setCur(line), [line]);
  const uid = React.useId();
  const badQty = !Number.isInteger(cur.quantity) || cur.quantity < 1;
  const badPrice = !(cur.unitPrice >= 0);
  const upd = (p: Partial<PoLine>) => { const n = { ...cur, ...p }; setCur(n); onChange?.(n); };
  const total = badQty || badPrice ? 0 : cur.quantity * cur.unitPrice;
  return (
    <div role="group" aria-label={`Line: ${line.description}`} className={cn("grid grid-cols-[1fr_5rem_6rem_6rem_auto] items-start gap-2 rounded-2xl border border-border bg-card p-2 text-card-foreground max-sm:grid-cols-2", className)}>
      <div className="max-sm:col-span-2"><label htmlFor={`${uid}d`} className="sr-only">Description</label><input id={`${uid}d`} className={cn(field, "w-full")} value={cur.description} onChange={(e) => upd({ description: e.target.value })} /></div>
      <div><label htmlFor={`${uid}q`} className="sr-only">Quantity</label><input id={`${uid}q`} type="number" min={1} step={1} aria-invalid={badQty} className={cn(field, "w-full", badQty && "border-destructive")} value={Number.isNaN(cur.quantity) ? "" : cur.quantity} onChange={(e) => upd({ quantity: e.target.value === "" ? NaN : Number(e.target.value) })} />{badQty && <p role="alert" className="text-xs text-destructive">Whole number, at least 1</p>}</div>
      <div><label htmlFor={`${uid}p`} className="sr-only">Unit price</label><input id={`${uid}p`} type="number" min={0} step="0.01" aria-invalid={badPrice} className={cn(field, "w-full", badPrice && "border-destructive")} value={Number.isNaN(cur.unitPrice) ? "" : cur.unitPrice} onChange={(e) => upd({ unitPrice: e.target.value === "" ? NaN : Number(e.target.value) })} />{badPrice && <p role="alert" className="text-xs text-destructive">Enter a price</p>}</div>
      <output aria-label="Line total" className="flex min-h-11 items-center justify-end text-sm font-medium tabular-nums text-foreground">{new Intl.NumberFormat(locale, { style: "currency", currency }).format(total)}</output>
      {onRemove && <button type="button" aria-label={`Remove line ${line.description}`} onClick={() => onRemove(line.id)} className="min-h-11 min-w-11 rounded-lg text-muted-foreground transition-transform hover:bg-muted active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">&times;</button>}
    </div>
  );
}

export { PoLineItemRow };
