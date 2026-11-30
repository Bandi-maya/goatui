"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface QueueMoveRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  track: string;
  artist: string;
  /** Place in the queue, starting at 1. */
  index: number;
  /** Queue length. */
  total: number;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onRemove?: () => void;
}

const B = "flex h-10 w-10 items-center justify-center rounded-md border-2 border-foreground text-foreground disabled:border-border disabled:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A queue row you reorder with buttons. A place number, the track, Move up and Move down chevron buttons that switch off at the ends, and Remove. Works by keyboard and touch with no drag. */
const QueueMoveRow = React.forwardRef<HTMLDivElement, QueueMoveRowProps>(({ track, artist, index, total, onMoveUp, onMoveDown, onRemove, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-center gap-2 border-b border-border py-2", className)} {...props}>
    <span className="w-6 text-center text-sm font-semibold tabular-nums text-foreground" aria-label={`Position ${index} of ${total}`}>{index}</span>
    <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-foreground">{track}</p><p className="truncate text-xs text-muted-foreground">{artist}</p></div>
    <button type="button" disabled={index <= 1} onClick={onMoveUp} aria-label={`Move ${track} up`} className={B}><svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 12.5L10 7l5.5 5.5" /></svg></button>
    <button type="button" disabled={index >= total} onClick={onMoveDown} aria-label={`Move ${track} down`} className={B}><svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 7.5L10 13l5.5-5.5" /></svg></button>
    <button type="button" onClick={onRemove} aria-label={`Remove ${track}`} className="min-h-10 rounded-md px-1 text-sm text-foreground underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Remove</button>
  </div>
));
QueueMoveRow.displayName = "QueueMoveRow";

export { QueueMoveRow };
