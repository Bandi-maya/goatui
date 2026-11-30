"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CutListRowProps extends Base {
  part: string;
  qty: number;
  /** Size text, for example "720 x 300 x 18 mm". */
  size: string;
  material?: string;
  cut: boolean;
  onCutChange?: (cut: boolean) => void;
}

/** Cut list row with a checkbox and a Cut or To cut word. */
export const CutListRow = React.forwardRef<HTMLDivElement, CutListRowProps>(({ part, qty, size, material, cut, onCutChange, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    {onCutChange && <input type="checkbox" checked={cut} onChange={(e) => onCutChange(e.target.checked)} aria-label={`${part}, cut`} className="h-5 w-5 shrink-0 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />}
    <div className="w-0 min-w-0 flex-1">
      <p className={cn("m-0 break-words text-sm font-semibold", cut ? "text-muted-foreground" : "text-foreground")}>{qty} x {label ?? part}</p>
      <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{size}{material ? ` \u00b7 ${material}` : ""}</p>
    </div>
    <span className="shrink-0 text-xs font-semibold text-foreground">{cut ? "Cut" : "To cut"}</span>
  </div>
));
CutListRow.displayName = "CutListRow";
