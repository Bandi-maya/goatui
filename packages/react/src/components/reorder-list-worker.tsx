"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface ReorderListItemWorker {
  id: string;
  label: React.ReactNode;
}

export interface ReorderListPropsWorker extends Omit<React.HTMLAttributes<HTMLUListElement>, "onChange"> {
  items: ReorderListItemWorker[];
  onItemsChange: (items: ReorderListItemWorker[]) => void;
}

/**
 * Sortable list. Each row has move up and move down buttons, so reordering works with a keyboard.
 * Pass the new order back through `onItemsChange`.
 */
const ReorderListWorker = React.forwardRef<HTMLUListElement, ReorderListPropsWorker>(({ items, onItemsChange, className, ...props }, ref) => {
  const move = (from: number, to: number) => {
    if (to < 0 || to >= items.length) return;
    const next = items.slice();
    const [it] = next.splice(from, 1);
    next.splice(to, 0, it);
    onItemsChange(next);
  };
  return (
    <ul ref={ref} className={cn("divide-y divide-border rounded-lg border border-border", className)} {...props}>
      {items.map((it, i) => (
        <li key={it.id} data-reorder-item className="flex items-center gap-2 px-3 py-2 text-sm">
          <span className="flex-1">{it.label}</span>
          <button
            type="button"
            aria-label="Move up"
            disabled={i === 0}
            onClick={() => move(i, i - 1)}
            className="grid size-7 place-items-center rounded-md hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30"
          >
            <span aria-hidden>↑</span>
          </button>
          <button
            type="button"
            aria-label="Move down"
            disabled={i === items.length - 1}
            onClick={() => move(i, i + 1)}
            className="grid size-7 place-items-center rounded-md hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30"
          >
            <span aria-hidden>↓</span>
          </button>
        </li>
      ))}
    </ul>
  );
});
ReorderListWorker.displayName = "ReorderListWorker";
export { ReorderListWorker };
