import * as React from "react";
import { cn } from "../lib/utils";
import { formatTimeLeft } from "./audio-utils";
import { watchedFraction } from "./video-utils";

export interface ContinueWatchingItemWorker {
  id: string;
  title: string;
  subtitle?: string;
  thumbnailSrc?: string;
  /** Watched seconds. */
  position: number;
  /** Length in seconds. */
  duration: number;
}

export interface ContinueWatchingRowPropsWorker extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  items: readonly ContinueWatchingItemWorker[];
  onResume?: (id: string) => void;
  onRemove?: (id: string) => void;
  title?: string;
  emptyText?: string;
}

/** Scrolling row of unfinished videos with a progress bar and time left. Optional remove button per item. */
const ContinueWatchingRowWorker = React.forwardRef<HTMLElement, ContinueWatchingRowPropsWorker>(({ items, onResume, onRemove, title = "Continue watching", emptyText = "Nothing to continue.", className, ...props }, ref) => (
  <section ref={ref} aria-label={title} className={cn("space-y-2", className)} {...props}>
    <h3 className="text-sm font-semibold">{title}</h3>
    {items.length === 0 ? <p className="text-xs text-muted-foreground">{emptyText}</p> : (
      <ul className="flex gap-3 overflow-x-auto pb-1">
        {items.map((it) => {
          const f = watchedFraction(it.position, it.duration);
          const left = formatTimeLeft(it.duration, it.position);
          return (
            <li key={it.id} className="relative w-48 shrink-0">
              <button type="button" aria-label={`Resume ${it.title}, ${left}`} onClick={() => onResume?.(it.id)} className="block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className="relative block overflow-hidden rounded-lg">
                  {it.thumbnailSrc ? <img src={it.thumbnailSrc} alt="" loading="lazy" className="aspect-video w-full object-cover" /> : <span aria-hidden className="block aspect-video w-full bg-muted" />}
                  <span aria-hidden className="absolute inset-x-0 bottom-0 block h-1 bg-muted"><span className="block h-full bg-primary" style={{ width: `${f * 100}%` }} /></span>
                </span>
                <span className="mt-1 block truncate text-sm font-medium">{it.title}</span>
                <span className="block truncate text-xs text-muted-foreground">{[it.subtitle, left].filter(Boolean).join(" · ")}</span>
              </button>
              {onRemove && <button type="button" aria-label={`Remove ${it.title} from continue watching`} onClick={() => onRemove(it.id)} className="absolute right-1 top-1 flex size-7 cursor-pointer items-center justify-center rounded-full bg-background/85 text-xs hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">✕</button>}
            </li>
          );
        })}
      </ul>
    )}
  </section>
));
ContinueWatchingRowWorker.displayName = "ContinueWatchingRowWorker";

export { ContinueWatchingRowWorker };
