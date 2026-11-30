"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HostelLaundryTokenRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Price per token. */
  tokenPrice: number;
  /** Tokens a wash needs, for example 2. Text only, shown beside the price. */
  perWash?: number;
  /** Most tokens that can be bought. Defaults to 10. */
  max?: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled token count. */
  count?: number;
  /** Initial token count when uncontrolled. Defaults to 0. */
  defaultCount?: number;
  /** Called with the new count. */
  onCountChange?: (count: number) => void;
}

const useCount = (value: number | undefined, def: number, min: number, max: number, on?: (n: number) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  const set = (n: number) => { const c = Math.min(max, Math.max(min, n)); if (value === undefined) setInner(c); on?.(c); };
  return [cur, set] as const;
};
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A laundry token row. A stepper with minus and plus buttons that stop at zero and the maximum, the count in words (No tokens, 1 token, 4 tokens) and the total. The per wash figure is text from props. Controlled or uncontrolled. */
const HostelLaundryTokenRow = React.forwardRef<HTMLDivElement, HostelLaundryTokenRowProps>(({ tokenPrice, perWash, max = 10, currency = "$", count, defaultCount = 0, onCountChange, className, ...props }, ref) => {
  const [n, set] = useCount(count, defaultCount, 0, max, onCountChange);
  return (
    <div ref={ref} className={cn("flex flex-wrap items-center gap-3 w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="text-sm font-semibold text-foreground">Laundry tokens, {money(tokenPrice, currency)} each</p>{perWash !== undefined && <p className="text-xs text-muted-foreground">A wash takes {perWash} {perWash === 1 ? "token" : "tokens"}</p>}<p role="status" className="text-xs font-semibold text-foreground">{n === 0 ? "No tokens" : `${n} ${n === 1 ? "token" : "tokens"}, ${money(n * tokenPrice, currency)}`}</p></div>
      <div className="flex items-center gap-2"><button type="button" aria-label="Fewer tokens" disabled={n <= 0} onClick={() => set(n - 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">-</button><span aria-hidden className="min-w-[1.5rem] text-center text-sm font-semibold text-foreground">{n}</span><button type="button" aria-label="More tokens" disabled={n >= max} onClick={() => set(n + 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">+</button></div>
    </div>
  );
});
HostelLaundryTokenRow.displayName = "HostelLaundryTokenRow";

export { HostelLaundryTokenRow };
