"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface GroupColumn<T> {
  id: string;
  header: React.ReactNode;
  cell?: (row: T) => React.ReactNode;
  align?: "start" | "end";
}

export interface RowGroup<T> {
  id: string;
  label: React.ReactNode;
  rows: T[];
  /** Summary shown on the group header, for example a subtotal. */
  summary?: React.ReactNode;
}

export interface GroupedRowsTableProps<T> extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  columns: GroupColumn<T>[];
  groups: RowGroup<T>[];
  rowKey: (row: T) => string;
  /** Ids of collapsed groups. */
  collapsed?: string[];
  defaultCollapsed?: string[];
  onCollapsedChange?: (ids: string[]) => void;
}

function GroupedRowsTableInner<T>({ columns, groups, rowKey, collapsed, defaultCollapsed = [], onCollapsedChange, className, ...props }: GroupedRowsTableProps<T>, ref: React.ForwardedRef<HTMLDivElement>) {
  const [inner, setInner] = React.useState(defaultCollapsed);
  const closed = collapsed ?? inner;
  const toggle = (id: string) => { const n = closed.includes(id) ? closed.filter((x) => x !== id) : [...closed, id]; setInner(n); onCollapsedChange?.(n); };
  return (
    <div ref={ref} className={cn("overflow-auto rounded-lg border border-border bg-card text-card-foreground", className)} {...props}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-muted">
            {columns.map((c) => <th key={c.id} scope="col" className={cn("px-3 py-2 text-xs font-medium text-muted-foreground", c.align === "end" ? "text-right" : "text-left")}>{c.header}</th>)}
          </tr>
        </thead>
        {groups.map((g) => {
          const isClosed = closed.includes(g.id);
          return (
            <tbody key={g.id} data-group={g.id}>
              <tr className="border-b border-border bg-muted/50">
                <th scope="rowgroup" colSpan={columns.length} className="px-3 py-1.5 text-left font-medium">
                  <button type="button" aria-expanded={!isClosed} onClick={() => toggle(g.id)} className="flex w-full items-center gap-2 rounded text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <span aria-hidden className={cn("transition-transform motion-reduce:transition-none", !isClosed && "rotate-90")}>›</span>
                    <span>{g.label}</span>
                    <span className="rounded-full bg-background px-1.5 text-xs font-normal text-muted-foreground">{g.rows.length}</span>
                    {g.summary ? <span className="ml-auto text-xs font-normal text-muted-foreground">{g.summary}</span> : null}
                  </button>
                </th>
              </tr>
              {isClosed ? null : g.rows.map((row) => (
                <tr key={rowKey(row)} className="border-b border-border last:border-0 hover:bg-muted/30">
                  {columns.map((c) => <td key={c.id} className={cn("px-3 py-2", c.align === "end" && "text-right")}>{c.cell ? c.cell(row) : (row as Record<string, React.ReactNode>)[c.id]}</td>)}
                </tr>
              ))}
            </tbody>
          );
        })}
      </table>
    </div>
  );
}

/** Table with collapsible group headers that show a row count and an optional summary. */
const GroupedRowsTable = React.forwardRef(GroupedRowsTableInner) as <T>(p: GroupedRowsTableProps<T> & React.RefAttributes<HTMLDivElement>) => React.ReactElement | null;
(GroupedRowsTable as unknown as { displayName: string }).displayName = "GroupedRowsTable";
export { GroupedRowsTable };
