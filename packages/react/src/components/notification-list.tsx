"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";

export interface NotificationItem {
  id: string;
  title: string;
  body?: string;
  /** Display time, for example "2m ago". */
  time?: string;
  read?: boolean;
  icon?: React.ReactNode;
  /** Optional action button. */
  action?: { label: string; onClick: () => void };
  /** Group heading, for example "Today". Items with the same group are listed together. */
  group?: string;
}

export interface NotificationListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  items: readonly NotificationItem[];
  /** Called when an item is opened. The item is then treated as read by the parent. */
  onOpen?: (item: NotificationItem) => void;
  onDismiss?: (id: string) => void;
  onMarkAllRead?: () => void;
  title?: string;
  emptyText?: string;
}

/** An inbox-style list of notifications with unread dots, grouping, dismiss, per-item actions and Mark all read. */
const NotificationList = React.forwardRef<HTMLDivElement, NotificationListProps>(({ items, onOpen, onDismiss, onMarkAllRead, title = "Notifications", emptyText = "You are all caught up", className, ...props }, ref) => {
  const unread = items.filter((i) => !i.read).length;
  const groups = items.reduce<Record<string, NotificationItem[]>>((a, i) => ((a[i.group ?? ""] ||= []).push(i), a), {});
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card text-card-foreground shadow-lg", className)} {...props}>
      <header className="flex items-center justify-between border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold">
          {title}
          {unread > 0 && <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground" aria-label={`${unread} unread`}>{unread}</span>}
        </h2>
        {onMarkAllRead && (
          <button type="button" disabled={unread === 0} onClick={onMarkAllRead} className="rounded-md text-xs text-muted-foreground underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
            Mark all read
          </button>
        )}
      </header>
      {items.length === 0 ? (
        <p className="px-4 py-8 text-center text-sm text-muted-foreground">{emptyText}</p>
      ) : (
        <div className="max-h-96 overflow-y-auto">
          {Object.entries(groups).map(([g, list]) => (
            <section key={g} aria-label={g || title}>
              {g && <h3 className="px-4 pb-1 pt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{g}</h3>}
              <ul>
                {list.map((n) => (
                  <li key={n.id} data-read={n.read ? "true" : "false"} className="group relative flex gap-3 px-4 py-3 hover:bg-muted/50">
                    {n.icon && <span aria-hidden className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-muted">{n.icon}</span>}
                    <button type="button" onClick={() => onOpen?.(n)} className="min-w-0 flex-1 rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <span className="flex items-center gap-2">
                        {!n.read && <span aria-label="Unread" role="img" className="size-2 shrink-0 rounded-full bg-primary" />}
                        <span className={cn("truncate text-sm", n.read ? "font-normal" : "font-semibold")}>{n.title}</span>
                      </span>
                      {n.body && <span className="mt-0.5 block text-xs text-muted-foreground">{n.body}</span>}
                      {n.time && <span className="mt-1 block text-[11px] text-muted-foreground">{n.time}</span>}
                    </button>
                    {n.action && (
                      <button type="button" onClick={n.action.onClick} className="self-center rounded-md border border-input px-2 py-1 text-xs font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        {n.action.label}
                      </button>
                    )}
                    {onDismiss && (
                      <button type="button" aria-label={`Dismiss ${n.title}`} onClick={() => onDismiss(n.id)} className="grid size-7 shrink-0 place-items-center self-start rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        <XIcon className="size-3.5" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
});
NotificationList.displayName = "NotificationList";

export { NotificationList };
