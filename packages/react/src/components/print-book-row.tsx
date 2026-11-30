"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PrintBookRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fewest pages. Defaults to 20. */
  minPages?: number;
  /** Most pages. Defaults to 80. */
  maxPages?: number;
  /** Pages covered by the base price. Defaults to 24. */
  includedPages?: number;
  /** Price for each extra page. */
  extraPerPage: number;
  /** Pages added or removed each press. Defaults to 2. */
  step?: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled page count. */
  pages?: number;
  /** Initial page count when uncontrolled. Defaults to the included pages. */
  defaultPages?: number;
  /** Called with the new page count. */
  onPagesChange?: (pages: number) => void;
}

const useCount = (value: number | undefined, def: number, min: number, max: number, on?: (n: number) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  const set = (n: number) => { const c = Math.min(max, Math.max(min, n)); if (value === undefined) setInner(c); on?.(c); };
  return [cur, set] as const;
};
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A photo book page count row. A stepper that moves by the step given between the fewest and most pages, a bar of pages against the most, and the cost in words (30 pages, 6 extra, $9.00 extra). At the base count it says Base price. Page limits and the price per page are props. */
const PrintBookRow = React.forwardRef<HTMLDivElement, PrintBookRowProps>(({ minPages = 20, maxPages = 80, includedPages = 24, extraPerPage, step = 2, currency = "$", pages, defaultPages, onPagesChange, className, ...props }, ref) => {
  const [p, setP] = useCount(pages, defaultPages ?? includedPages, minPages, maxPages, onPagesChange);
  const extra = Math.max(0, p - includedPages);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex items-center justify-between gap-2"><p className="text-sm font-semibold text-foreground">Pages<span className="block text-xs font-normal text-muted-foreground">{minPages} to {maxPages}, {includedPages} in the base price</span></p><div className="flex items-center gap-2"><button type="button" aria-label="Fewer pages" disabled={p <= minPages} onClick={() => setP(p - step)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">-</button><span aria-hidden className="min-w-[3rem] text-center text-sm font-semibold text-foreground">{p}</span><button type="button" aria-label="More pages" disabled={p >= maxPages} onClick={() => setP(p + step)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">+</button></div></div>
      <div aria-hidden className="mt-2 h-2 w-full rounded-md border-2 border-border"><div className="h-full rounded-sm bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${Math.min(100, (p / maxPages) * 100)}%` }} /></div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{p} pages, {extra === 0 ? "Base price" : `${extra} extra, ${money(extra * extraPerPage, currency)} extra`}</p>
    </div>
  );
});
PrintBookRow.displayName = "PrintBookRow";

export { PrintBookRow };
