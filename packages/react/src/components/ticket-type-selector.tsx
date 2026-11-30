"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TicketType { id: string; name: string; price: number; description?: string; /** Tickets left; omit for unlimited. */ remaining?: number; maxPerOrder?: number }
export interface TicketTypeSelectorProps {
  types: readonly TicketType[];
  value?: Record<string, number>;
  defaultValue?: Record<string, number>;
  onChange?: (value: Record<string, number>, total: number) => void;
  currency?: string;
  locale?: string;
  className?: string;
}

/** Choose ticket quantities. Steppers respect remaining stock and the per-order cap; sold out types say so; the total is written below. */
function TicketTypeSelector({ types, value, defaultValue, onChange, currency = "USD", locale = "en-US", className }: TicketTypeSelectorProps) {
  const [inner, setInner] = React.useState<Record<string, number>>(defaultValue ?? {});
  const cur = value ?? inner;
  const f = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
  const total = types.reduce((a, t) => a + (cur[t.id] ?? 0) * t.price, 0);
  const count = types.reduce((a, t) => a + (cur[t.id] ?? 0), 0);
  const set = (t: TicketType, q: number) => { const n = { ...cur, [t.id]: q }; if (value === undefined) setInner(n); onChange?.(n, types.reduce((a, x) => a + (n[x.id] ?? 0) * x.price, 0)); };
  const btn = "min-h-11 min-w-11 rounded-lg border border-border text-lg text-foreground transition-transform hover:bg-muted active:scale-95 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div className={cn("w-full max-w-md rounded-2xl border border-border bg-card p-3 text-card-foreground", className)}>
      <ul className="divide-y divide-border">
        {types.map((t) => {
          const q = cur[t.id] ?? 0;
          const cap = Math.min(t.maxPerOrder ?? Infinity, t.remaining ?? Infinity);
          const out = t.remaining === 0;
          return (
            <li key={t.id} className="flex items-center gap-3 py-2">
              <div className="min-w-0 flex-1"><p className="text-sm font-medium text-foreground">{t.name} <span className="font-normal text-muted-foreground">{f(t.price)}</span></p>
                <p className="text-xs text-muted-foreground">{out ? "Sold out" : t.remaining !== undefined && t.remaining <= 10 ? `Only ${t.remaining} left` : t.description ?? ""}</p></div>
              <div role="group" aria-label={`${t.name} quantity`} className="flex items-center gap-1">
                <button type="button" className={btn} aria-label={`Fewer ${t.name}`} disabled={q <= 0} onClick={() => set(t, q - 1)}>&minus;</button>
                <span className="w-8 text-center text-sm tabular-nums text-foreground">{q}</span>
                <button type="button" className={btn} aria-label={`More ${t.name}`} disabled={out || q >= cap} onClick={() => set(t, q + 1)}>+</button>
              </div>
            </li>
          );
        })}
      </ul>
      <p role="status" className="mt-2 flex justify-between border-t border-border pt-2 text-sm"><span className="text-muted-foreground">{count} ticket{count === 1 ? "" : "s"}</span><span className="font-semibold tabular-nums text-foreground">{f(total)}</span></p>
    </div>
  );
}

export { TicketTypeSelector };
