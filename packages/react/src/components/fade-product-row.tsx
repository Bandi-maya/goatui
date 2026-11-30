"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FadeProduct {
  id: string;
  /** Product as written, for example Matte clay. */
  name: string;
  /** Price of the product. */
  price: number;
  /** Units on the shelf. */
  left: number;
}

export interface FadeProductRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Products on the shelf. */
  products: FadeProduct[];
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A shelf row. Each product with its price and the stock in words (In stock, Last one, Sold out) with a tick, a half bar or a cross, and a line counting the products in stock (2 of 3 products in stock). Stock and prices are props from the shop. */
const FadeProductRow = React.forwardRef<HTMLDivElement, FadeProductRowProps>(({ products, currency = "$", className, ...props }, ref) => {
  const n = products.filter((p) => p.left > 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {products.map((p) => (
          <li key={p.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", p.left > 0 ? "border-border" : "border-dashed border-border text-muted-foreground")}><span className="min-w-0"><span className="block text-sm font-semibold">{p.name}</span><span>{money(p.price, currency)}</span></span><span className="inline-flex items-center gap-1 font-semibold">{p.left > 1 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : p.left === 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{p.left === 0 ? "Sold out" : p.left === 1 ? "Last one" : "In stock"}</span></li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n} of {products.length} products in stock</p>
    </div>
  );
});
FadeProductRow.displayName = "FadeProductRow";

export { FadeProductRow };
