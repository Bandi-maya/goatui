"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FerryFoodItem {
  id: string;
  name: string;
  /** Price of one. */
  price: number;
  /** Diet note, for example Vegetarian. */
  note?: string;
  /** Whether the item is added at the start. */
  added?: boolean;
}

export interface FerryFoodRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pre-order items. */
  items: FerryFoodItem[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Text from the operator, for example Collect at the cafe on deck 5. */
  collect?: string;
  /** Called with the item id and whether it is added. */
  onItemChange?: (id: string, added: boolean) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** An onboard food pre-order row. Items as checkboxes with price and diet note, Added in words with a mark, a total, and the collect text from the operator. Items and prices are props, nothing is charged. */
const FerryFoodRow = React.forwardRef<HTMLDivElement, FerryFoodRowProps>(({ items, currency = "$", collect, onItemChange, className, ...props }, ref) => {
  const [on, setOn] = React.useState<Record<string, boolean>>(() => Object.fromEntries(items.map((i) => [i.id, !!i.added])));
  const flip = (id: string) => { const n = !on[id]; setOn((s) => ({ ...s, [id]: n })); onItemChange?.(id, n); };
  const got = items.filter((i) => on[i.id]);
  const total = got.reduce((a, i) => a + i.price, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", got.length > 0 ? "border-primary" : "border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{items.map((i) => { const c = !!on[i.id]; return (
        <li key={i.id}><button type="button" role="checkbox" aria-checked={c} onClick={() => flip(i.id)} className="flex min-h-10 w-full items-center gap-2 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2", c ? "border-primary text-foreground" : "border-border")}>{c && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
          <span className="min-w-0 text-xs"><span className="block break-words font-semibold text-foreground">{i.name}, {money(i.price, currency)}</span><span className="text-muted-foreground">{c ? "Added" : "Not added"}{i.note ? `, ${i.note}` : ""}</span></span>
        </button></li>); })}</ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{got.length === 0 ? "Nothing pre-ordered" : `${got.length} ${got.length === 1 ? "item" : "items"}, ${money(total, currency)}`}</p>
      {collect && <p className="break-words text-xs text-muted-foreground">{collect}</p>}
    </div>
  );
});
FerryFoodRow.displayName = "FerryFoodRow";

export { FerryFoodRow };
