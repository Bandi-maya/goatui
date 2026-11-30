"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ConcessionComboRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Combo name. */
  name: string;
  /** What is in the combo. */
  contents: string[];
  /** Price for one combo. */
  price: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Most that can be ordered. Defaults to 10. */
  max?: number;
  /** Controlled quantity. */
  quantity?: number;
  /** Initial quantity when uncontrolled. */
  defaultQuantity?: number;
  /** Called with the new quantity. */
  onQuantityChange?: (quantity: number) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A concession combo row. Name, contents and price, a quantity stepper with Remove one and Add one buttons, and the order in words (Not in order, 2 in order, $12.00). Controlled or uncontrolled, bounded by max. */
const ConcessionComboRow = React.forwardRef<HTMLDivElement, ConcessionComboRowProps>(({ name, contents, price, currency = "$", max = 10, quantity, defaultQuantity = 0, onQuantityChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultQuantity);
  const q = quantity ?? inner;
  const set = (n: number) => { const v = Math.max(0, Math.min(max, n)); if (quantity === undefined) setInner(v); onQuantityChange?.(v); };
  const sb = "flex h-10 w-10 items-center justify-center rounded-md border-2 border-primary text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60";
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", q > 0 ? "border-primary" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{name}, {money(price, currency)}</p><p className="text-xs text-muted-foreground">{contents.join(", ")}</p><p role="status" className="text-xs font-semibold text-foreground">{q === 0 ? "Not in order" : `${q} in order, ${money(price * q, currency)}`}</p></div>
      <div className="flex items-center gap-2">
        <button type="button" aria-label="Remove one" disabled={q <= 0} onClick={() => set(q - 1)} className={sb}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 10h12" /></svg></button>
        <span aria-hidden className="min-w-[1.5rem] text-center text-sm font-semibold text-foreground">{q}</span>
        <button type="button" aria-label="Add one" disabled={q >= max} onClick={() => set(q + 1)} className={sb}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 10h12M10 4v12" /></svg></button>
      </div>
    </div>
  );
});
ConcessionComboRow.displayName = "ConcessionComboRow";

export { ConcessionComboRow };
