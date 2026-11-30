"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ToolBorrowLogRowProps extends Base {
  tool: string;
  /** Who has it. */
  person: string;
  /** Date text for when it went out. */
  since: string;
  returned?: boolean;
  onReturned?: () => void;
}

/** Tool lending log row. Says Out or Returned. */
export const ToolBorrowLogRow = React.forwardRef<HTMLDivElement, ToolBorrowLogRowProps>(({ tool, person, since, returned, onReturned, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? tool}</p>
      <p className="m-0 break-words text-xs text-muted-foreground">{person} {"\u00b7"} since {since}</p>
    </div>
    <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", returned ? "bg-muted" : "bg-warning/20")}>{returned ? "Returned" : "Out"}</span>
    {onReturned && !returned && <button type="button" onClick={onReturned} aria-label={`Mark ${tool} returned`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Returned</button>}
  </div>
));
ToolBorrowLogRow.displayName = "ToolBorrowLogRow";
