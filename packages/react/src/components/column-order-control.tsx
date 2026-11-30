import * as React from "react";
import { cn } from "../lib/utils";
import { ReorderButtons } from "./reorder-buttons";
import type { OrderedColumn } from "../hooks/use-column-order";

export interface ColumnOrderControlProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "onToggle"> {
  columns: OrderedColumn[];
  onMove: (id: string, delta: -1 | 1) => void;
  onToggle: (id: string, visible: boolean) => void;
  /** Accessible name of the list. Default "Table columns". */
  label?: string;
}

/** Column picker for a table: a visibility checkbox and move up and down buttons per column. Pair with useColumnOrder. No pointer dragging, so it works the same on touch and keyboard. */
export function ColumnOrderControl({ columns, onMove, onToggle, label = "Table columns", className, ...props }: ColumnOrderControlProps) {
  const visibleCount = columns.filter((c) => c.visible).length;
  return (
    <ul aria-label={label} className={cn("space-y-1", className)} {...props}>
      {columns.map((c, i) => (
        <li key={c.id} className="flex items-center gap-1 rounded-lg border border-border bg-card px-1 text-sm">
          <label className="flex min-h-11 flex-1 items-center gap-3 px-2">
            <input type="checkbox" className="size-5" checked={c.visible} disabled={c.visible && visibleCount <= 1} onChange={(e) => onToggle(c.id, e.target.checked)} />
            <span>{c.label}</span>
          </label>
          <ReorderButtons itemLabel={c.label} onMoveUp={() => onMove(c.id, -1)} onMoveDown={() => onMove(c.id, 1)} canMoveUp={i > 0} canMoveDown={i < columns.length - 1} />
        </li>
      ))}
    </ul>
  );
}
