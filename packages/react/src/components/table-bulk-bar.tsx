"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface BulkAction {
  id: string;
  label: string;
  destructive?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface TableBulkBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Rows selected. The bar hides at 0. */
  selectedCount: number;
  /** Rows in the whole table or filter. Shows "Select all n" when larger than the selection. */
  totalCount?: number;
  actions: BulkAction[];
  onClear?: () => void;
  onSelectAll?: () => void;
  clearLabel?: string;
  /** Builds the "3 selected" text. */
  countText?: (n: number) => string;
}

/** Bar for actions on selected table rows. Announces the count politely and offers Select all and Clear. */
const TableBulkBar = React.forwardRef<HTMLDivElement, TableBulkBarProps>(
  ({ selectedCount, totalCount, actions, onClear, onSelectAll, clearLabel = "Clear selection", countText = (n) => `${n} selected`, className, ...props }, ref) => {
    if (selectedCount <= 0) return null;
    const more = totalCount !== undefined && totalCount > selectedCount;
    return (
      <div ref={ref} role="toolbar" aria-label="Bulk actions" className={cn("flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card px-3 py-2 text-sm text-card-foreground shadow-sm", className)} {...props}>
        <span role="status" className="font-medium">{countText(selectedCount)}</span>
        {more && onSelectAll ? <button type="button" onClick={onSelectAll} className="text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Select all {totalCount}</button> : null}
        <span className="ml-auto flex flex-wrap items-center gap-1.5">
          {actions.map((a) => (
            <button key={a.id} type="button" disabled={a.disabled} onClick={a.onSelect} className={cn("rounded-md border border-border px-3 py-1 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50", a.destructive && "text-destructive")}>{a.label}</button>
          ))}
          {onClear ? <button type="button" aria-label={clearLabel} onClick={onClear} className="rounded-md px-2 py-1 leading-none text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">×</button> : null}
        </span>
      </div>
    );
  }
);
TableBulkBar.displayName = "TableBulkBar";
export { TableBulkBar };
