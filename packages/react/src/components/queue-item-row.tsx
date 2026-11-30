"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface QueueItemRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "title"> {
  title: string;
  meta: string;
  /** Position in the queue, starting at 1. */
  position: number;
  total: number;
  playing?: boolean;
  dragging?: boolean;
  onMove?: (direction: "up" | "down") => void;
  onRemove?: () => void;
  /** Props for the drag handle, from a drag library. */
  handleProps?: React.HTMLAttributes<HTMLSpanElement>;
}

/** A row in the play queue. The grip on the left starts a drag through handleProps, and Move up and Move down buttons do the same job for keyboards. The position reads as 2 of 5. */
const QueueItemRow = React.forwardRef<HTMLLIElement, QueueItemRowProps>(({ title, meta, position, total, playing = false, dragging = false, onMove, onRemove, handleProps, className, ...props }, ref) => {
  const btn = cn("flex h-10 w-10 items-center justify-center rounded-md text-foreground active:scale-[0.92] disabled:opacity-30", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background");
  const arrow = (d: string) => <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} /></svg>;
  return (
    <li ref={ref} aria-label={`${title}, ${position} of ${total}`} className={cn("flex items-center gap-2 rounded-md border bg-card py-1 pl-1 pr-1", dragging ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <span {...handleProps} aria-hidden className={cn("flex h-10 w-8 shrink-0 cursor-grab touch-none items-center justify-center text-muted-foreground", handleProps?.className)}>
        <svg viewBox="0 0 12 18" className="h-5 w-3" fill="currentColor">{[3, 9, 15].map((y) => <React.Fragment key={y}><circle cx="3" cy={y} r="1.4" /><circle cx="9" cy={y} r="1.4" /></React.Fragment>)}</svg>
      </span>
      <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-foreground">{playing && <span className="mr-2 rounded-[4px] border border-foreground px-1 text-[10px] font-semibold uppercase">Playing</span>}{title}</p><p className="truncate text-xs text-muted-foreground">{meta}</p></div>
      {onMove && <><button type="button" aria-label={`Move ${title} up`} disabled={position <= 1} onClick={() => onMove("up")} className={btn}>{arrow("M5 12l5-5 5 5")}</button><button type="button" aria-label={`Move ${title} down`} disabled={position >= total} onClick={() => onMove("down")} className={btn}>{arrow("M5 8l5 5 5-5")}</button></>}
      {onRemove && <button type="button" aria-label={`Remove ${title} from queue`} onClick={onRemove} className={btn}>{arrow("M5 5l10 10M15 5L5 15")}</button>}
    </li>
  );
});
QueueItemRow.displayName = "QueueItemRow";

export { QueueItemRow };
