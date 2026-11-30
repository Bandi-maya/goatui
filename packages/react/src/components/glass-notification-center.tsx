"use client";

import * as React from "react";
import { GlassPanel, type GlassPanelProps } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassNotification {
  id: string;
  title: string;
  body?: string;
  time: string;
}

export interface GlassNotificationCenterProps extends Omit<GlassPanelProps, "children"> {
  items: readonly GlassNotification[];
  /** Called after an item is dismissed. */
  onDismiss?: (id: string) => void;
  /** Called after Clear all, with every id that was shown. */
  onClearAll?: (ids: string[]) => void;
}

/** Notification list on a glass lens with per-item Dismiss and Clear all. */
const GlassNotificationCenter = React.forwardRef<HTMLDivElement, GlassNotificationCenterProps>(({ items, onDismiss, onClearAll, height, className, ...props }, ref) => {
  const [gone, setGone] = React.useState<Set<string>>(new Set());
  const shown = items.filter((i) => !gone.has(i.id));
  return (
    <GlassPanel ref={ref} height={height ?? 120 + Math.max(1, shown.length) * 58} className={cn("max-w-sm", className)} {...props}>
      <section aria-label="Notifications" className="w-full text-left">
        <div className="flex items-center justify-between">
          <strong className="text-sm font-semibold">Notifications</strong>
          <button
            type="button"
            disabled={shown.length === 0}
            onClick={() => {
              setGone(new Set(items.map((i) => i.id)));
              onClearAll?.(shown.map((i) => i.id));
            }}
            className="min-h-11 rounded-full px-3 text-xs font-medium transition-[transform,opacity] hover:bg-white/10 active:scale-95 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Clear all
          </button>
        </div>
        {shown.length === 0 ? (
          <p role="status" className="py-4 text-center text-sm text-white/80">All caught up.</p>
        ) : (
          <ul>
            {shown.map((n) => (
              <li key={n.id} className="flex items-start gap-3 py-2">
                <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-white" />
                <div className="min-w-0 flex-1">
                  <p className="flex items-baseline justify-between gap-2 text-sm">
                    <strong className="truncate font-semibold">{n.title}</strong>
                    <time className="shrink-0 text-xs text-white/70">{n.time}</time>
                  </p>
                  {n.body && <p className="truncate text-xs text-white/80">{n.body}</p>}
                </div>
                <button
                  type="button"
                  aria-label={`Dismiss ${n.title}`}
                  onClick={() => {
                    setGone((s) => new Set(s).add(n.id));
                    onDismiss?.(n.id);
                  }}
                  className="flex size-11 shrink-0 items-center justify-center rounded-full transition-transform hover:bg-white/10 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" /></svg>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </GlassPanel>
  );
});
GlassNotificationCenter.displayName = "GlassNotificationCenter";

export { GlassNotificationCenter };
