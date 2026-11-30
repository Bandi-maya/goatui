"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MapPin {
  id: string;
  name: string;
  /** e.g. "Stop 1 · Old City". */
  detail?: string;
}

export interface MapPinListProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onChange"> {
  "aria-label": string;
  title?: string;
  pins: MapPin[];
  /** Reorder callback with the new id order. */
  onReorder?: (ids: string[]) => void;
}

const IconPin = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

/** Map pin list: numbered stops reordered with labelled move buttons. */
const MapPinList = React.forwardRef<HTMLElement, MapPinListProps>(
  ({ className, "aria-label": ariaLabel, title, pins, onReorder, ...props }, ref) => {
    const [order, setOrder] = React.useState<string[] | null>(null);
    const ids = order ?? pins.map((p) => p.id);
    const byId = new Map(pins.map((p) => [p.id, p]));
    const move = (id: string, dir: -1 | 1) => {
      const next = [...ids];
      const i = next.indexOf(id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= next.length) return;
      [next[i], next[j]] = [next[j], next[i]];
      setOrder(next);
      onReorder?.(next);
    };
    const btn = "inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40";
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
          {title && <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</h2>}
          <ol className={cn("space-y-1", title && "mt-3")}>
            {ids.map((id, i) => {
              const pin = byId.get(id);
              if (!pin) return null;
              return (
                <li key={id} className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2">
                  <span aria-hidden className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold tabular-nums text-primary">
                    {i + 1}
                  </span>
                  <IconPin size={13} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">{pin.name}</span>
                    {pin.detail && <span className="block truncate text-xs text-muted-foreground">{pin.detail}</span>}
                  </span>
                  <span className="flex shrink-0 gap-0.5">
                    <button type="button" aria-label={`Move ${pin.name} up`} disabled={i === 0} onClick={() => move(id, -1)} className={btn}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m6 15 6-6 6 6" /></svg>
                    </button>
                    <button type="button" aria-label={`Move ${pin.name} down`} disabled={i === ids.length - 1} onClick={() => move(id, 1)} className={btn}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    );
  }
);
MapPinList.displayName = "MapPinList";

export { MapPinList };
