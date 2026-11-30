"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RangeBucket {
  id: string;
  /** Bucket name, for example Medium. */
  name: string;
  /** Balls in the bucket. */
  balls: number;
  /** Price for one bucket. */
  price: number;
}

export interface RangeBucketRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bucket sizes on offer. */
  buckets: RangeBucket[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Most buckets in one order. Defaults to 6. */
  maxBuckets?: number;
  /** Controlled selected bucket id. */
  selected?: string;
  /** Initial selected bucket id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the bucket id when the choice changes. */
  onSelectedChange?: (id: string) => void;
  /** Controlled number of buckets. */
  count?: number;
  /** Initial number of buckets when uncontrolled. Defaults to 1. */
  defaultCount?: number;
  /** Called with the number of buckets when it changes. */
  onCountChange?: (n: number) => void;
}

const useRadio = (ids: string[], selected: string | undefined, defaultSelected: string | undefined, on?: (id: string) => void) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const cur = selected ?? inner;
  const pick = (id: string) => { if (selected === undefined) setInner(id); on?.(id); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const id = ids[(i + step + ids.length) % ids.length];
    pick(id);
    (e.currentTarget.parentElement?.querySelector(`[data-id="${id}"]`) as HTMLElement | null)?.focus();
  };
  return { cur, pick, onKey };
};
const useCount = (value: number | undefined, def: number, min: number, max: number, on?: (n: number) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  const set = (n: number) => { const c = Math.min(max, Math.max(min, n)); if (value === undefined) setInner(c); on?.(c); };
  return [cur, set] as const;
};
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A ball bucket row. A radio group of bucket sizes with the balls and the price, a stepper for how many buckets, and a line that writes the order (2 x Medium, 100 balls, $14.00). Selected in words with a mark, arrow keys move the choice. Sizes and prices are props, nothing is bought. */
const RangeBucketRow = React.forwardRef<HTMLDivElement, RangeBucketRowProps>(({ buckets, currency = "$", maxBuckets = 6, selected, defaultSelected, onSelectedChange, count, defaultCount = 1, onCountChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(buckets.map((b) => b.id), selected, defaultSelected, onSelectedChange);
  const [n, setN] = useCount(count, defaultCount, 1, maxBuckets, onCountChange);
  const ch = buckets.find((b) => b.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Bucket size" className="flex flex-col gap-2">
        {buckets.map((b, i) => { const on = b.id === cur; return (
          <button key={b.id} type="button" role="radio" aria-checked={on} data-id={b.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(b.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{b.name}</span><span className="block text-xs text-muted-foreground">{b.balls} balls, {money(b.price, currency)}</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 rounded-md border-2 border-border bg-card p-3">
        <p className="text-sm font-semibold text-foreground">Buckets</p>
        <div className="flex items-center gap-2"><button type="button" aria-label="Fewer buckets" disabled={n <= 1} onClick={() => setN(n - 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">-</button><span aria-hidden className="min-w-[2rem] text-center text-sm font-semibold text-foreground">{n}</span><button type="button" aria-label="More buckets" disabled={n >= maxBuckets} onClick={() => setN(n + 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">+</button></div>
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${n} x ${ch.name}, ${ch.balls * n} balls, ${money(ch.price * n, currency)}` : "Pick a bucket size"}</p>
    </div>
  );
});
RangeBucketRow.displayName = "RangeBucketRow";

export { RangeBucketRow };
