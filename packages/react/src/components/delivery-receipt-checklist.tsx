"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card, smallBtn } from "../lib/status-kit";

export interface DeliveryItem { id: string; name: string; ordered: number }
export interface DeliveryReceiptChecklistProps {
  items: readonly DeliveryItem[];
  /** Called with received quantities by item id. */
  onConfirm?: (received: Record<string, number>) => void;
  className?: string;
}

/** Goods-in check. Enter what arrived per line; short and over deliveries are named, and Confirm writes the result. */
function DeliveryReceiptChecklist({ items, onConfirm, className }: DeliveryReceiptChecklistProps) {
  const [rec, setRec] = React.useState<Record<string, number>>(() => Object.fromEntries(items.map((i) => [i.id, i.ordered])));
  const [done, setDone] = React.useState(false);
  const uid = React.useId();
  const diff = items.filter((i) => (rec[i.id] ?? 0) !== i.ordered).length;
  return (
    <section aria-label="Delivery receipt" className={cn(card, "w-full max-w-md space-y-2", className)}>
      <ul className="space-y-2">{items.map((i) => { const r = rec[i.id] ?? 0; const w = r < i.ordered ? `Short by ${i.ordered - r}` : r > i.ordered ? `${r - i.ordered} extra` : "Complete"; return (
        <li key={i.id} className="flex items-center gap-2 text-sm"><label htmlFor={`${uid}${i.id}`} className="min-w-0 flex-1"><span className="block text-foreground">{i.name}</span><span className="block text-xs text-muted-foreground">Ordered {i.ordered}. {w}</span></label>
          <input id={`${uid}${i.id}`} type="number" min={0} step={1} disabled={done} value={Number.isNaN(r) ? "" : r} onChange={(e) => setRec({ ...rec, [i.id]: e.target.value === "" ? 0 : Math.max(0, Math.floor(Number(e.target.value))) })} className="min-h-11 w-20 rounded-lg border border-border bg-background px-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /></li>); })}</ul>
      <p role="status" className={cn("text-sm", done ? "text-success" : diff ? "text-warning" : "text-muted-foreground")}>{done ? (diff ? `Receipt saved with ${diff} difference${diff === 1 ? "" : "s"}.` : "Receipt saved. Everything arrived.") : diff ? `${diff} line${diff === 1 ? "" : "s"} differ from the order.` : "All quantities match the order."}</p>
      {!done && <button type="button" className={cn(smallBtn, "w-full bg-primary text-primary-foreground hover:bg-primary")} onClick={() => { setDone(true); onConfirm?.(rec); }}>Confirm receipt</button>}
    </section>
  );
}

export { DeliveryReceiptChecklist };
