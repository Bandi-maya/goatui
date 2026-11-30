import * as React from "react";
import { cn } from "../lib/utils";
import { formatClock } from "./audio-utils";

export interface QueueItem {
  id: string;
  title: string;
  subtitle?: string;
  /** Seconds. */
  duration?: number;
}

export interface AudioQueueListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onPlay"> {
  items: readonly QueueItem[];
  nowPlayingId?: string | null;
  onPlay?: (id: string) => void;
  onRemove?: (id: string) => void;
  onMove?: (id: string, direction: "up" | "down") => void;
  onClear?: () => void;
  emptyText?: string;
}

/** Up-next queue with play, remove and reorder buttons. The playing item is marked. */
const AudioQueueList = React.forwardRef<HTMLDivElement, AudioQueueListProps>(({ items, nowPlayingId, onPlay, onRemove, onMove, onClear, emptyText = "Your queue is empty.", className, ...props }, ref) => {
  const small = "size-8 cursor-pointer rounded-md text-xs text-muted-foreground hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("rounded-2xl border border-border bg-card p-2 text-card-foreground", className)} {...props}>
      <div className="flex items-center justify-between px-2 py-1">
        <h3 className="text-sm font-semibold">Up next</h3>
        {onClear && items.length > 0 && <button type="button" onClick={onClear} className="min-h-8 cursor-pointer rounded-md px-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Clear</button>}
      </div>
      {items.length === 0 ? <p className="px-2 py-4 text-center text-xs text-muted-foreground">{emptyText}</p> : (
        <ol>
          {items.map((it, i) => {
            const now = it.id === nowPlayingId;
            return (
              <li key={it.id} aria-current={now ? "true" : undefined} className={cn("flex items-center gap-1 rounded-lg", now && "bg-primary/10")}>
                <button type="button" onClick={() => onPlay?.(it.id)} className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-md px-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <span aria-hidden className="w-4 text-xs tabular-nums text-muted-foreground">{now ? "▶" : i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className={cn("block truncate text-sm", now && "font-medium")}>{it.title}{now && <span className="sr-only"> (playing)</span>}</span>
                    {it.subtitle && <span className="block truncate text-xs text-muted-foreground">{it.subtitle}</span>}
                  </span>
                  {it.duration !== undefined && <span className="text-xs tabular-nums text-muted-foreground">{formatClock(it.duration)}</span>}
                </button>
                {onMove && (
                  <>
                    <button type="button" aria-label={`Move ${it.title} up`} disabled={i === 0} onClick={() => onMove(it.id, "up")} className={small}>↑</button>
                    <button type="button" aria-label={`Move ${it.title} down`} disabled={i === items.length - 1} onClick={() => onMove(it.id, "down")} className={small}>↓</button>
                  </>
                )}
                {onRemove && <button type="button" aria-label={`Remove ${it.title}`} onClick={() => onRemove(it.id)} className={small}>✕</button>}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
});
AudioQueueList.displayName = "AudioQueueList";

export { AudioQueueList };
