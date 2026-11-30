"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DiveGearItem {
  id: string;
  /** Item name, for example Wetsuit. */
  name: string;
  /** Sizes on offer, for example S, M, L. */
  sizes: string[];
  /** Hire fee. Zero reads Free hire. */
  fee: number;
  /** Whether it is hired at the start. */
  hired?: boolean;
  /** Size chosen at the start. */
  size?: string;
}

export interface DiveGearRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Gear on offer. */
  items: DiveGearItem[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Called with the item id, whether it is hired and the size. */
  onGearChange?: (id: string, hired: boolean, size: string | undefined) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A gear hire and sizing row. Each item is a checkbox with its fee, and when hired a row of size buttons appears with the size written out (Wetsuit, size M, hired). A line counts hired items and the total. A hired item with no size is flagged as Pick a size. Items, sizes and fees are props. */
const DiveGearRow = React.forwardRef<HTMLDivElement, DiveGearRowProps>(({ items, currency = "$", onGearChange, className, ...props }, ref) => {
  const [st, setSt] = React.useState<Record<string, { on: boolean; size?: string }>>(() => Object.fromEntries(items.map((i) => [i.id, { on: !!i.hired, size: i.size }])));
  const set = (id: string, on: boolean, size: string | undefined) => { setSt((s) => ({ ...s, [id]: { on, size } })); onGearChange?.(id, on, size); };
  const got = items.filter((i) => st[i.id]?.on);
  const total = got.reduce((a, i) => a + i.fee, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", got.length > 0 ? "border-primary" : "border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {items.map((i) => { const s = st[i.id]; const on = !!s?.on; return (
          <li key={i.id}>
            <button type="button" role="checkbox" aria-checked={on} onClick={() => set(i.id, !on, s?.size)} className="flex min-h-10 w-full items-center gap-2 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2", on ? "border-primary text-foreground" : "border-border")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
              <span className="min-w-0 text-xs"><span className="block break-words font-semibold text-foreground">{i.name}, {i.fee === 0 ? "free hire" : money(i.fee, currency)}</span><span className="text-muted-foreground">{on ? (s?.size ? `Size ${s.size}, hired` : "Pick a size") : "Not hired"}</span></span>
            </button>
            {on && <div role="radiogroup" aria-label={`${i.name} size`} className="ml-7 mt-1 flex flex-wrap gap-1">{i.sizes.map((z) => <button key={z} type="button" role="radio" aria-checked={s?.size === z} onClick={() => set(i.id, true, z)} className={cn("min-h-10 min-w-10 rounded-md border-2 px-2 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", s?.size === z ? "border-primary" : "border-border")}>{z}</button>)}</div>}
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{got.length === 0 ? "Nothing hired" : `${got.length} ${got.length === 1 ? "item" : "items"} hired, ${money(total, currency)}`}</p>
    </div>
  );
});
DiveGearRow.displayName = "DiveGearRow";

export { DiveGearRow };
