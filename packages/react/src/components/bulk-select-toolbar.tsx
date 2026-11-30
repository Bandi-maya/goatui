"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface BulkAction { id: string; label: string; destructive?: boolean }
export interface BulkSelectToolbarProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  selected: number;
  total: number;
  actions: BulkAction[];
  onAction: (id: string) => void;
  /** Select all when not all are selected, clear when all are. */
  onToggleAll: () => void;
  onClear?: () => void;
}

/** Toolbar for bulk mail actions. Shows a mixed checkbox and the count in words. */
export const BulkSelectToolbar = React.forwardRef<HTMLDivElement, BulkSelectToolbarProps>(({ selected, total, actions, onAction, onToggleAll, onClear, className, label, ...props }, ref) => {
  const box = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => { if (box.current) box.current.indeterminate = selected > 0 && selected < total; }, [selected, total]);
  const none = selected === 0;
  return (
    <div ref={ref} role="toolbar" aria-label={label ?? "Bulk actions"} className={cn("box-border flex w-full max-w-lg flex-wrap items-center gap-2 rounded-xl border border-border bg-card px-3 py-2", className)} {...props}>
      <input ref={box} type="checkbox" checked={total > 0 && selected === total} onChange={onToggleAll} aria-label="Select all" className="m-0 h-4 w-4 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      <span role="status" className="text-xs font-semibold tabular-nums text-foreground">{none ? "None selected" : `${selected} of ${total} selected`}</span>
      <span className="ml-auto flex flex-wrap gap-1.5">
        {actions.map((a) => <button key={a.id} type="button" disabled={none} onClick={() => onAction(a.id)} className={cn("box-border h-8 shrink-0 appearance-none rounded-lg border border-border bg-transparent px-3 text-xs font-semibold text-foreground transition-transform hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40", a.destructive && "text-destructive")}>{a.label}</button>)}
        {onClear && !none && <button type="button" onClick={onClear} className="box-border h-8 shrink-0 appearance-none rounded-lg border border-border bg-transparent px-3 text-xs font-semibold text-foreground transition-transform hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring border-transparent">Clear</button>}
      </span>
    </div>
  );
});
BulkSelectToolbar.displayName = "BulkSelectToolbar";
