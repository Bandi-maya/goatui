"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface VirtualRowListProps<T> extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  items: T[];
  /** Fixed row height in px. */
  rowHeight: number;
  /** Viewport height in px. */
  height: number;
  renderRow: (item: T, index: number) => React.ReactNode;
  /** Extra rows drawn above and below the viewport. */
  overscan?: number;
  rowKey?: (item: T, index: number) => string | number;
  label?: string;
}

/** Windowed list for long tables: only the visible rows are in the DOM. Rows keep their aria-rowindex so screen readers know the position. */
function VirtualRowListInner<T>({ items, rowHeight, height, renderRow, overscan = 4, rowKey, label = "Rows", className, onScroll, ...props }: VirtualRowListProps<T>, ref: React.ForwardedRef<HTMLDivElement>) {
  const [top, setTop] = React.useState(0);
  const first = Math.max(0, Math.floor(top / rowHeight) - overscan);
  const last = Math.min(items.length, Math.ceil((top + height) / rowHeight) + overscan);
  return (
    <div
      ref={ref}
      role="table"
      aria-label={label}
      aria-rowcount={items.length}
      tabIndex={0}
      onScroll={(e) => { setTop(e.currentTarget.scrollTop); onScroll?.(e); }}
      className={cn("overflow-auto rounded-lg border border-border bg-card text-card-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
      style={{ height }}
      {...props}
    >
      <div role="rowgroup" style={{ height: items.length * rowHeight, position: "relative" }}>
        {items.slice(first, last).map((item, k) => {
          const i = first + k;
          return (
            <div key={rowKey ? rowKey(item, i) : i} role="row" aria-rowindex={i + 1} data-index={i} className="absolute inset-x-0 flex items-center border-b border-border px-3 text-sm" style={{ top: i * rowHeight, height: rowHeight }}>
              {renderRow(item, i)}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const VirtualRowList = React.forwardRef(VirtualRowListInner) as <T>(p: VirtualRowListProps<T> & React.RefAttributes<HTMLDivElement>) => React.ReactElement | null;
(VirtualRowList as unknown as { displayName: string }).displayName = "VirtualRowList";
export { VirtualRowList };
