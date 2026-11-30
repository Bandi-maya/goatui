"use client";

import * as React from "react";
import { Reorder } from "framer-motion";
import { cn, SPRING_SNAP, focusRing, KitIcon, useIds } from "../lib/accordion-kit";

export interface ReorderItem {
  id: string;
  title: string;
  tag?: string;
}

export interface ReorderAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: readonly ReorderItem[];
  /** Called with the new order after a drag or a keyboard move. */
  onReorder?: (items: ReorderItem[]) => void;
}

/** Drag rows by their grip and springs settle the list. Alt plus the up and down arrows moves a focused row. */
const ReorderAccordion = React.forwardRef<HTMLDivElement, ReorderAccordionProps>(({ items, onReorder, className, ...props }, ref) => {
  const [list, setList] = React.useState<ReorderItem[]>([...items]);
  const ids = useIds();
  const [note, setNote] = React.useState("Drag rows to reorder");
  const set = (next: ReorderItem[]) => {
    setList(next);
    onReorder?.(next);
  };
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= list.length) return;
    const next = [...list];
    [next[i], next[j]] = [next[j], next[i]];
    set(next);
    setNote(`${next[j].title} moved to position ${j + 1}`);
    requestAnimationFrame(() => document.getElementById(ids.h(next[j].id))?.focus());
  };
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <Reorder.Group axis="y" values={list} onReorder={set} aria-label="Reorderable list" className="space-y-2">
        {list.map((it, i) => (
          <Reorder.Item
            key={it.id}
            value={it}
            id={ids.h(it.id)}
            tabIndex={0}
            whileDrag={{ scale: 1.02 }}
            transition={SPRING_SNAP}
            onKeyDown={(e: React.KeyboardEvent) => {
              if (e.altKey && e.key === "ArrowUp") {
                e.preventDefault();
                move(i, -1);
              } else if (e.altKey && e.key === "ArrowDown") {
                e.preventDefault();
                move(i, 1);
              }
            }}
            className={cn("flex min-h-11 cursor-grab list-none items-center gap-3 rounded-xl border border-border bg-card px-3 text-sm text-card-foreground active:cursor-grabbing", focusRing)}
          >
            <span aria-hidden="true" className="text-muted-foreground">
              <KitIcon name="grip" size={14} />
            </span>
            <span className="w-4 text-xs tabular-nums text-muted-foreground">{i + 1}</span>
            <span className="flex-1 font-medium">{it.title}</span>
            {it.tag && <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{it.tag}</span>}
          </Reorder.Item>
        ))}
      </Reorder.Group>
      <p aria-live="polite" className="mt-2 text-center text-xs text-muted-foreground">{note}</p>
    </div>
  );
});
ReorderAccordion.displayName = "ReorderAccordion";

export { ReorderAccordion };
