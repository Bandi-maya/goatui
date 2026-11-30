"use client";

import * as React from "react";
import { Reorder, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSnappy, type LoaderBaseProps } from "../lib/loader-utils";

export interface ReorderableTagsProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Items, in order. */
  items: string[];
  /** Called with the new order. */
  onReorder?: (items: string[]) => void;
  /** Group label. */
  label?: string;
}

/** Drag-to-reorder tag list. Alt plus arrow keys reorder from the keyboard. */
export const ReorderableTags = React.forwardRef<HTMLDivElement, ReorderableTagsProps>(
  ({ items, onReorder, label = "Tags. Drag, or press Alt with arrow keys, to reorder.", className, ...props }, ref) => {
    const move = (x: string, d: number) => {
      const i = items.indexOf(x);
      const j = i + d;
      if (j < 0 || j >= items.length) return;
      const c = items.slice();
      [c[i], c[j]] = [c[j], c[i]];
      onReorder?.(c);
    };
    return (
      <div ref={ref} className={cn("w-full max-w-64", className)} {...props}>
        <Reorder.Group axis="y" values={items} onReorder={(v: string[]) => onReorder?.(v)} className="m-0 grid list-none gap-1.5 p-0" aria-label={label}>
          {items.map((x, i) => (
            <Reorder.Item
              key={x}
              value={x}
              transition={springSnappy}
              whileDrag={{ scale: 1.03, zIndex: 5 }}
              className="flex cursor-grab items-center gap-2.5 rounded-lg border border-border bg-card px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing"
              tabIndex={0}
              onKeyDown={(e: React.KeyboardEvent) => {
                if (e.altKey && e.key === "ArrowUp") {
                  e.preventDefault();
                  move(x, -1);
                }
                if (e.altKey && e.key === "ArrowDown") {
                  e.preventDefault();
                  move(x, 1);
                }
              }}
            >
              <span className="grid grid-cols-2 gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4, 5].map((d) => (
                  <i key={d} className="size-[3px] rounded-full bg-muted-foreground/50" />
                ))}
              </span>
              <span className="flex-1 text-xs font-semibold text-foreground">{x}</span>
              <span className="text-[10px] tabular-nums text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
            </Reorder.Item>
          ))}
        </Reorder.Group>
      </div>
    );
  }
);
ReorderableTags.displayName = "ReorderableTags";
