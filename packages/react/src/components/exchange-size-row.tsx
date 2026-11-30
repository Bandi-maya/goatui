"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ExchangeSizeRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  title: string;
  /** Size being returned. */
  currentSize: string;
  sizes: { id: string; label: string; inStock: boolean }[];
  value: string | null;
  onValueChange: (id: string) => void;
}

/** Item with its current size and chips to pick a replacement size. Out of stock sizes are disabled. */
export const ExchangeSizeRow = React.forwardRef<HTMLDivElement, ExchangeSizeRowProps>(({ title, currentSize, sizes, value, onValueChange, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border grid w-full max-w-md gap-2 rounded-xl border border-border bg-card p-3", className)} {...props}>
    <div className="flex items-baseline justify-between gap-2"><span className="truncate text-sm font-semibold text-foreground">{title}</span><span className="shrink-0 text-xs text-muted-foreground">Now size {currentSize}</span></div>
    <div role="radiogroup" aria-label={label ?? `New size for ${title}`} className="flex flex-wrap gap-1.5">
      {sizes.map((s) => {
        const on = s.id === value;
        return <button key={s.id} type="button" role="radio" aria-checked={on} disabled={!s.inStock} aria-label={s.inStock ? s.label : `${s.label}, out of stock`} onClick={() => onValueChange(s.id)} className={cn("h-8 min-w-10 appearance-none rounded-md border px-2 text-xs font-semibold transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:line-through disabled:opacity-40 motion-reduce:active:scale-100", on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-transparent text-foreground hover:bg-muted")}>{s.label}</button>;
      })}
    </div>
  </div>
));
ExchangeSizeRow.displayName = "ExchangeSizeRow";
