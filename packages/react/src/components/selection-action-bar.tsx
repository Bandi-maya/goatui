"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SelectionActionBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of files selected. */
  count: number;
  /** Total number of files that can be selected. */
  total: number;
  onSelectAll?: () => void;
  onClear?: () => void;
  onShare?: () => void;
  onMove?: () => void;
  onDelete?: () => void;
}

const B = "min-h-10 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** The bar that appears when files are selected. A count sentence, Select all or Clear, and Share, Move and Delete buttons. With nothing selected it says so and hides the actions. The count change is announced. */
const SelectionActionBar = React.forwardRef<HTMLDivElement, SelectionActionBarProps>(({ count, total, onSelectAll, onClear, onShare, onMove, onDelete, className, ...props }, ref) => (
  <div ref={ref} role="toolbar" aria-label="File actions" className={cn("w-full max-w-md rounded-md border-2 border-foreground bg-card p-2", className)} {...props}>
    <div className="flex items-center justify-between gap-2"><p className="text-sm font-semibold text-foreground" aria-live="polite">{count === 0 ? "Nothing selected" : `${count} of ${total} selected`}</p>{count < total ? <button type="button" onClick={onSelectAll} className={cn(B, "border-transparent underline underline-offset-2")}>Select all</button> : <button type="button" onClick={onClear} className={cn(B, "border-transparent underline underline-offset-2")}>Clear</button>}</div>
    {count > 0 && <div className="mt-1 flex flex-wrap gap-2"><button type="button" onClick={onShare} className={B}>Share</button><button type="button" onClick={onMove} className={B}>Move</button><button type="button" onClick={onDelete} className={cn(B, "bg-foreground text-background")}>Delete {count}</button>{count < total && <button type="button" onClick={onClear} className={cn(B, "border-border")}>Clear</button>}</div>}
  </div>
));
SelectionActionBar.displayName = "SelectionActionBar";

export { SelectionActionBar };
