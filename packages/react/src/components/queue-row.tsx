"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { XSmallIcon } from "../lib/select-shared";

export interface QueueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  artist?: string;
  /** e.g. "3:45". */
  duration?: string;
  /** Currently playing. */
  active?: boolean;
  onSelect?: () => void;
  onRemove?: () => void;
}

/** Queue row: a queued track with a drag handle, playing state and remove. */
export const QueueRow = React.forwardRef<HTMLDivElement, QueueRowProps>(function QueueRow(
  { className, title, artist, duration, active = false, onSelect, onRemove, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-2 rounded-lg p-2 text-card-foreground transition-colors duration-150 ease-out motion-reduce:transition-none", active ? "bg-primary/5" : "bg-card", className)} {...props}>
      <span aria-hidden="true" className="flex shrink-0 cursor-grab flex-col gap-[3px] px-1 py-1 text-muted-foreground">
        {[0, 1, 2].map((i) => (
          <span key={i} className="flex gap-[3px]"><span className="size-[3px] rounded-full bg-current" /><span className="size-[3px] rounded-full bg-current" /></span>
        ))}
      </span>
      <button type="button" onClick={onSelect} aria-current={active ? "true" : undefined} className={cn("min-w-0 flex-1 rounded-md py-0.5 text-left", FOCUS_RING)}>
        <p className={cn("truncate text-sm", active ? "font-semibold text-primary" : "font-medium text-foreground")}>{title}</p>
        {artist && <p className="truncate text-xs text-muted-foreground">{artist}</p>}
      </button>
      {active && <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wide text-primary">Playing</span>}
      {duration && <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{duration}</span>}
      {onRemove && (
        <button type="button" aria-label={`Remove ${title ?? "track"} from queue`} onClick={onRemove} className={cn("flex size-6 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive motion-reduce:transition-none", FOCUS_RING)}>
          <XSmallIcon size={11} />
        </button>
      )}
    </div>
  );
});
