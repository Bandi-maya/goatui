"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface DigestNotification {
  id: string;
  title: string;
  body?: string;
  time: string;
  unread?: boolean;
}
export interface DigestGroup {
  heading: string;
  items: DigestNotification[];
}

export interface NotificationDigestListProps extends Omit<LoaderBaseProps, "children"> {
  groups: DigestGroup[];
  onItemClick?: (item: DigestNotification) => void;
  onMarkAllRead?: () => void;
  emptyLabel?: string;
}

/** Notifications grouped by day with unread dots and a mark-all-read action. */
export const NotificationDigestList = React.forwardRef<HTMLDivElement, NotificationDigestListProps>(
  ({ groups, onItemClick, onMarkAllRead, emptyLabel = "You're all caught up", className, label = "Notifications", ...props }, ref) => {
    const unread = groups.reduce((n, g) => n + g.items.filter((i) => i.unread).length, 0);
    const total = groups.reduce((n, g) => n + g.items.length, 0);
    return (
      <section ref={ref} aria-label={label} className={cn("box-border w-full max-w-md rounded-xl border border-border bg-card", className)} {...props}>
        <header className="flex items-center justify-between border-b border-border px-4 py-3">
          <h3 className="m-0 text-sm font-semibold text-foreground">
            Notifications {unread > 0 && <span className="ml-1 rounded-full bg-primary px-1.5 py-0.5 text-[11px] text-primary-foreground">{unread}</span>}
          </h3>
          <button type="button" disabled={unread === 0} onClick={onMarkAllRead} className="appearance-none border-0 bg-transparent p-0 text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40">
            Mark all read
          </button>
        </header>
        {total === 0 ? (
          <p className="m-0 px-4 py-6 text-center text-sm text-muted-foreground">{emptyLabel}</p>
        ) : (
          groups.map((g) => (
            <div key={g.heading}>
              <h4 className="m-0 bg-muted/50 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{g.heading}</h4>
              <ul className="m-0 list-none p-0">
                {g.items.map((i) => (
                  <li key={i.id}>
                    <button type="button" onClick={() => onItemClick?.(i)} className="box-border flex w-full appearance-none gap-3 border-0 bg-transparent px-4 py-2.5 text-left transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
                      <span aria-hidden="true" className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", i.unread ? "bg-primary" : "bg-transparent")} />
                      <span className="grid min-w-0 flex-1 gap-0.5">
                        <span className={cn("truncate text-sm text-foreground", i.unread ? "font-semibold" : "font-normal")}>
                          {i.title}
                          {i.unread && <span className="sr-only"> (unread)</span>}
                        </span>
                        {i.body && <span className="truncate text-xs text-muted-foreground">{i.body}</span>}
                      </span>
                      <span className="shrink-0 text-[11px] text-muted-foreground">{i.time}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </section>
    );
  },
);
NotificationDigestList.displayName = "NotificationDigestList";
