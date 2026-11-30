"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface SectionReorderRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  name: string;
  index: number;
  total: number;
  visible?: boolean;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onVisibleChange?: (visible: boolean) => void;
}

/** Section row with move up, move down and a show switch. Position is also written as "2 of 5". */
export const SectionReorderRow = React.forwardRef<HTMLDivElement, SectionReorderRowProps>(({ name, index, total, visible = true, onMoveUp, onMoveDown, onVisibleChange, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-2 rounded-xl border border-border bg-card px-3 py-2", !visible && "opacity-60", className)} {...props}>
    <span className="w-12 shrink-0 text-xs tabular-nums text-muted-foreground">{index} of {total}</span>
    <span className="w-0 min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{label ?? name}</span>
    <button type="button" disabled={index <= 1} onClick={onMoveUp} aria-label={`Move ${name} up`} className="grid h-8 w-8 shrink-0 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground transition-transform hover:bg-muted active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30">{"\u2191"}</button>
    <button type="button" disabled={index >= total} onClick={onMoveDown} aria-label={`Move ${name} down`} className="grid h-8 w-8 shrink-0 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground transition-transform hover:bg-muted active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30">{"\u2193"}</button>
    {onVisibleChange && <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-foreground"><input type="checkbox" checked={visible} onChange={(e) => onVisibleChange(e.target.checked)} className="m-0 h-4 w-4 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />Show</label>}
  </div>
));
SectionReorderRow.displayName = "SectionReorderRow";
