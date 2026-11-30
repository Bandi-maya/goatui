"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface ExpandColumn<T> {
  id: string;
  header: React.ReactNode;
  cell?: (row: T) => React.ReactNode;
  align?: "start" | "end";
}

export interface ExpandRowsTableProps<T> extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  columns: ExpandColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  /** Detail content shown under an expanded row. */
  renderDetail: (row: T) => React.ReactNode;
  /** Ids of expanded rows. */
  expanded?: string[];
  defaultExpanded?: string[];
  onExpandedChange?: (ids: string[]) => void;
  /** Only one row open at a time. */
  single?: boolean;
  rowLabel?: (row: T) => string;
}

function ExpandRowsTableInner<T>({ columns, rows, rowKey, renderDetail, expanded, defaultExpanded = [], onExpandedChange, single = false, rowLabel, className, ...props }: ExpandRowsTableProps<T>, ref: React.ForwardedRef<HTMLDivElement>) {
  const [inner, setInner] = React.useState<string[]>(defaultExpanded);
  const open = expanded ?? inner;
  const uid = React.useId();
  const toggle = (id: string) => {
    const next = open.includes(id) ? open.filter((x) => x !== id) : single ? [id] : [...open, id];
    setInner(next);
    onExpandedChange?.(next);
  };
  return (
    <div ref={ref} className={cn("overflow-auto rounded-lg border border-border bg-card text-card-foreground", className)} {...props}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-muted">
            <th scope="col" className="w-10 px-3 py-2"><span className="sr-only">Expand</span></th>
            {columns.map((c) => <th key={c.id} scope="col" className={cn("px-3 py-2 text-xs font-medium text-muted-foreground", c.align === "end" ? "text-right" : "text-left")}>{c.header}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const id = rowKey(row);
            const isOpen = open.includes(id);
            return (
              <React.Fragment key={id}>
                <tr data-expanded={isOpen} className={cn("border-b border-border", isOpen && "bg-muted/40")}>
                  <td className="px-3 py-2">
                    <button type="button" aria-expanded={isOpen} aria-controls={`${uid}-${id}`} aria-label={`${isOpen ? "Collapse" : "Expand"} ${rowLabel?.(row) ?? id}`} onClick={() => toggle(id)} className="grid size-6 place-items-center rounded text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <span aria-hidden className={cn("transition-transform motion-reduce:transition-none", isOpen && "rotate-90")}>›</span>
                    </button>
                  </td>
                  {columns.map((c) => <td key={c.id} className={cn("px-3 py-2", c.align === "end" && "text-right")}>{c.cell ? c.cell(row) : (row as Record<string, React.ReactNode>)[c.id]}</td>)}
                </tr>
                {isOpen ? (
                  <tr id={`${uid}-${id}`} data-detail className="border-b border-border bg-muted/20">
                    <td />
                    <td colSpan={columns.length} className="px-3 py-3 text-muted-foreground">{renderDetail(row)}</td>
                  </tr>
                ) : null}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Table where each row opens a detail line beneath it. The toggle is a real button with aria-expanded. */
const ExpandRowsTable = React.forwardRef(ExpandRowsTableInner) as <T>(p: ExpandRowsTableProps<T> & React.RefAttributes<HTMLDivElement>) => React.ReactElement | null;
(ExpandRowsTable as unknown as { displayName: string }).displayName = "ExpandRowsTable";
export { ExpandRowsTable };
