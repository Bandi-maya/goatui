"use client";

import * as React from "react";
import { Reorder, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import { ChevronDownIcon } from "../lib/icons";

export interface RankedItem {
  id: string;
  label: string;
  hint?: string;
}

export interface RankedListProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "onChange" | "defaultValue"> {
  items: readonly RankedItem[];
  /** Ordered ids. Controlled. */
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (ids: readonly string[]) => void;
}

/** A list the user ranks. Drag a row, or use the up and down buttons for keyboard and touch. */
const RankedList = React.forwardRef<HTMLOListElement, RankedListProps>(({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [order, setOrder] = useControllable<readonly string[]>(value, defaultValue ?? items.map((i) => i.id), onValueChange);
  const byId = new Map(items.map((i) => [i.id, i]));
  const move = (from: number, to: number) => {
    if (to < 0 || to >= order.length) return;
    const n = [...order]; const [x] = n.splice(from, 1); n.splice(to, 0, x); setOrder(n);
  };
  const btn = "flex h-6 w-8 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30";
  return (
    <Reorder.Group ref={ref as React.Ref<HTMLOListElement>} as="ol" axis="y" values={[...order]} onReorder={(v: string[]) => setOrder(v)} className={cn("flex flex-col gap-1.5", className)} {...(props as object)}>
      {order.map((id, i) => {
        const it = byId.get(id);
        if (!it) return null;
        return (
          <Reorder.Item key={id} value={id} dragListener={!reduce} whileDrag={{ scale: 1.02 }} className="flex min-h-12 cursor-grab touch-none items-center gap-3 rounded-md border border-border bg-card px-3 py-2 active:cursor-grabbing">
            <span className="w-5 text-center text-sm font-semibold tabular-nums text-muted-foreground">{i + 1}</span>
            <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-foreground">{it.label}</span>{it.hint && <span className="block truncate text-xs text-muted-foreground">{it.hint}</span>}</span>
            <span className="flex flex-col">
              <button type="button" aria-label={`Move ${it.label} up`} disabled={i === 0} onClick={() => move(i, i - 1)} className={btn}><ChevronDownIcon className="h-4 w-4 rotate-180" /></button>
              <button type="button" aria-label={`Move ${it.label} down`} disabled={i === order.length - 1} onClick={() => move(i, i + 1)} className={btn}><ChevronDownIcon className="h-4 w-4" /></button>
            </span>
          </Reorder.Item>
        );
      })}
    </Reorder.Group>
  );
});
RankedList.displayName = "RankedList";

export { RankedList };
