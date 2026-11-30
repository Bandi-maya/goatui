"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ShowNotesChecklistRowProps extends Base {
  items: { label: string; done: boolean }[];
  /** Called with the item label and the new state. */
  onItemChange?: (label: string, done: boolean) => void;
}

/** Show notes checklist with a count of items done. */
export const ShowNotesChecklistRow = React.forwardRef<HTMLDivElement, ShowNotesChecklistRowProps>(({ items, onItemChange, className, label, ...props }, ref) => {
  const count = items.filter((i) => i.done).length;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-sm font-semibold text-foreground">{label ?? "Show notes"} <span className="font-normal tabular-nums text-muted-foreground">{count} of {items.length} done</span></p>
      <ul className="m-0 mt-1.5 flex list-none flex-col gap-1 p-0">
        {items.map((it) => (
          <li key={it.label}>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
              <input type="checkbox" checked={it.done} onChange={(e) => onItemChange?.(it.label, e.target.checked)} className="m-0 h-4 w-4 shrink-0 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              <span className={it.done ? "break-words text-muted-foreground line-through" : "break-words"}>{it.label}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
});
ShowNotesChecklistRow.displayName = "ShowNotesChecklistRow";
