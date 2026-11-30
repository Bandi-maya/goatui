"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BoxItem { name: string; count: number }

export interface BoxBuilderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** Box size, for example 12 for a dozen. */
  size: number;
  /** Items you can add. */
  items: readonly string[];
  value?: readonly BoxItem[];
  defaultValue?: readonly BoxItem[];
  onValueChange?: (value: BoxItem[]) => void;
}

/** A dozen box builder row. A grid of cells that fill as you add (solid when taken), a count in words (9 of 12 chosen), and a minus and plus pair per item. Plus buttons switch off when the box is full. */
const BoxBuilderRow = React.forwardRef<HTMLDivElement, BoxBuilderRowProps>(({ size, items, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const init = items.map((name) => ({ name, count: defaultValue?.find((d) => d.name === name)?.count ?? 0 }));
  const [inner, setInner] = React.useState<BoxItem[]>(init);
  const v: readonly BoxItem[] = value ?? inner;
  const total = v.reduce((a, b) => a + b.count, 0);
  const set = (name: string, d: number) => { const n = v.map((x) => (x.name === name ? { ...x, count: x.count + d } : x)); if (value === undefined) setInner(n); onValueChange?.(n); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-4", className)} {...props}>
      <div role="meter" aria-label="Box filled" aria-valuemin={0} aria-valuemax={size} aria-valuenow={total} className="flex flex-wrap gap-1.5">
        {Array.from({ length: size }, (_, i) => <span key={i} className={cn("h-6 w-6 rounded-full border-2 border-foreground", i < total && "bg-foreground")} />)}
      </div>
      <p aria-live="polite" className="mt-2 text-sm font-semibold tabular-nums text-foreground">{total} of {size} chosen{total === size ? ". Box is full" : ""}</p>
      <ul className="mt-2 flex flex-col divide-y divide-border">
        {v.map((it) => (
          <li key={it.name} className="flex items-center justify-between gap-3 py-2">
            <span className="text-sm text-foreground">{it.name}</span>
            <span className="flex items-center gap-2">
              <button type="button" aria-label={`Remove one ${it.name}`} disabled={it.count <= 0} onClick={() => set(it.name, -1)} className="inline-flex min-h-9 items-center justify-center rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent h-9 w-9 px-0">-</button>
              <span className="w-5 text-center text-sm font-semibold tabular-nums text-foreground">{it.count}</span>
              <button type="button" aria-label={`Add one ${it.name}`} disabled={total >= size} onClick={() => set(it.name, 1)} className="inline-flex min-h-9 items-center justify-center rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent h-9 w-9 px-0">+</button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
});
BoxBuilderRow.displayName = "BoxBuilderRow";

export { BoxBuilderRow };
