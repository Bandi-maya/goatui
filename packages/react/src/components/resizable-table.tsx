"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ResizableColumn<R> {
  id: string;
  header: React.ReactNode;
  /** Plain text name for the resize handle. Defaults to the id. */
  label?: string;
  /** Start width in px. Default 160. */
  width?: number;
  minWidth?: number;
  maxWidth?: number;
  cell: (row: R) => React.ReactNode;
}

export interface ResizableTableProps<R> extends Omit<React.TableHTMLAttributes<HTMLTableElement>, "children"> {
  columns: ResizableColumn<R>[];
  rows: R[];
  getRowId: (row: R) => string;
  /** Controlled widths by column id, px. */
  widths?: Record<string, number>;
  onWidthsChange?: (widths: Record<string, number>) => void;
  /** Keyboard step in px. Shift is 4x. Default 10. */
  step?: number;
  caption?: string;
}

/** Table whose column edges can be dragged or moved with the arrow keys (the edge is a separator you can focus). Widths clamp to each column's min and max. */
export function ResizableTable<R>({ columns, rows, getRowId, widths: widthsProp, onWidthsChange, step = 10, caption, className, ...props }: ResizableTableProps<R>) {
  const [inner, setInner] = React.useState<Record<string, number>>({});
  const widths = widthsProp ?? inner;
  const drag = React.useRef<{ id: string; startX: number; startW: number } | null>(null);
  const widthOf = (c: ResizableColumn<R>) => widths[c.id] ?? c.width ?? 160;
  const clamp = (c: ResizableColumn<R>, w: number) => Math.min(c.maxWidth ?? Infinity, Math.max(c.minWidth ?? 60, Math.round(w)));
  const setWidth = (c: ResizableColumn<R>, w: number) => {
    const next = { ...widths, [c.id]: clamp(c, w) };
    if (widthsProp === undefined) setInner(next);
    onWidthsChange?.(next);
  };
  const total = columns.reduce((s, c) => s + widthOf(c), 0);

  return (
    <div className="overflow-x-auto">
      <table className={cn("table-fixed border-collapse text-sm", className)} style={{ width: total }} {...props}>
        {caption && <caption className="sr-only">{caption}</caption>}
        <colgroup>{columns.map((c) => <col key={c.id} style={{ width: widthOf(c) }} />)}</colgroup>
        <thead>
          <tr className="border-b border-border">
            {columns.map((c) => (
              <th key={c.id} scope="col" className="relative truncate px-3 py-2 text-left font-semibold">
                {c.header}
                <div
                  role="separator"
                  tabIndex={0}
                  aria-orientation="vertical"
                  aria-label={`Resize ${c.label ?? c.id} column`}
                  aria-valuenow={widthOf(c)}
                  aria-valuemin={c.minWidth ?? 60}
                  {...(c.maxWidth !== undefined ? { "aria-valuemax": c.maxWidth } : {})}
                  className="absolute right-0 top-0 h-full w-px cursor-col-resize touch-none bg-border outline-none hover:bg-primary focus-visible:bg-primary after:absolute after:inset-y-0 after:-inset-x-[22px] after:content-['']"
                  onKeyDown={(e) => {
                    const k = e.shiftKey ? step * 4 : step;
                    if (e.key === "ArrowLeft") { e.preventDefault(); setWidth(c, widthOf(c) - k); }
                    else if (e.key === "ArrowRight") { e.preventDefault(); setWidth(c, widthOf(c) + k); }
                    else if (e.key === "Home") { e.preventDefault(); setWidth(c, c.minWidth ?? 60); }
                    else if (e.key === "End" && c.maxWidth !== undefined) { e.preventDefault(); setWidth(c, c.maxWidth); }
                  }}
                  onPointerDown={(e) => { e.currentTarget.setPointerCapture?.(e.pointerId); drag.current = { id: c.id, startX: e.clientX, startW: widthOf(c) }; e.preventDefault(); }}
                  onPointerMove={(e) => { const d = drag.current; if (d && d.id === c.id) setWidth(c, d.startW + e.clientX - d.startX); }}
                  onPointerUp={() => { drag.current = null; }}
                  onPointerCancel={() => { drag.current = null; }}
                />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={getRowId(r)} className="border-b border-border">
              {columns.map((c) => <td key={c.id} className="truncate px-3 py-2">{c.cell(r)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
