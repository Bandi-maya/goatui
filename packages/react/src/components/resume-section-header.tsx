"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ResumeSectionHeaderProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  title: string;
  /** Entry count shown after the title. */
  count?: number;
  /** Spread onto the drag handle button, for example a drag library's listeners. */
  handleProps?: React.ButtonHTMLAttributes<HTMLButtonElement>;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onAdd?: () => void;
}

/** Section header with a drag handle. Without a drag library the handle moves the section with Arrow Up and Down. */
export const ResumeSectionHeader = React.forwardRef<HTMLDivElement, ResumeSectionHeaderProps>(({ title, count, handleProps, onMoveUp, onMoveDown, onAdd, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-2 border-b border-border pb-2", className)} {...props}>
    <button type="button" aria-label={label ?? `Move ${title} section`} {...handleProps} onKeyDown={(e) => { if (e.key === "ArrowUp" && onMoveUp) { e.preventDefault(); onMoveUp(); } else if (e.key === "ArrowDown" && onMoveDown) { e.preventDefault(); onMoveDown(); } handleProps?.onKeyDown?.(e); }} className={cn("grid h-8 w-8 shrink-0 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground transition-transform hover:bg-muted active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-grab touch-none", handleProps?.className)}>
      <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor"><circle cx="6" cy="3.5" r="1.3" /><circle cx="10" cy="3.5" r="1.3" /><circle cx="6" cy="8" r="1.3" /><circle cx="10" cy="8" r="1.3" /><circle cx="6" cy="12.5" r="1.3" /><circle cx="10" cy="12.5" r="1.3" /></svg>
    </button>
    <h3 className="m-0 flex-1 truncate text-base font-bold text-foreground">{title}{count !== undefined && <span className="ml-2 text-xs font-medium tabular-nums text-muted-foreground">{count}</span>}</h3>
    {onAdd && <button type="button" onClick={onAdd} className="box-border h-8 shrink-0 appearance-none rounded-lg border border-border bg-transparent px-3 text-xs font-semibold text-foreground transition-transform hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Add</button>}
  </div>
));
ResumeSectionHeader.displayName = "ResumeSectionHeader";
