"use client";

import * as React from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { KitIcon, type KitIconName } from "../lib/accordion-kit";
import { cn } from "../lib/utils";

export interface NotificationPopoverItem {
  id: string;
  title: string;
  description?: string;
  time: string;
  icon?: Extract<KitIconName, "chat" | "bell" | "check" | "star" | "box" | "chart">;
  read?: boolean;
}

export interface NotificationPopoverProps {
  items: readonly NotificationPopoverItem[];
  /** Called when an unread row is pressed. */
  onRead?: (id: string) => void;
  /** Called after Mark all read, with the ids that were unread. */
  onMarkAllRead?: (ids: string[]) => void;
  defaultOpen?: boolean;
  className?: string;
}

/** Bell button with an unread badge that opens a list of notifications. */
function NotificationPopover({ items, onRead, onMarkAllRead, defaultOpen = false, className }: NotificationPopoverProps) {
  const [read, setRead] = React.useState<Set<string>>(() => new Set(items.filter((i) => i.read).map((i) => i.id)));
  const unreadIds = items.filter((i) => !read.has(i.id)).map((i) => i.id);
  return (
    <Popover defaultOpen={defaultOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={unreadIds.length ? `Notifications, ${unreadIds.length} unread` : "Notifications"}
          className={cn(
            "relative flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-[transform,background-color] hover:bg-muted active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            className
          )}
        >
          <KitIcon name="bell" size={18} />
          {unreadIds.length > 0 && (
            <span aria-hidden="true" className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1 text-[11px] font-bold text-destructive-foreground">
              {unreadIds.length}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between border-b border-border px-3 py-2">
          <p className="text-sm font-semibold">Notifications</p>
          <button
            type="button"
            disabled={unreadIds.length === 0}
            onClick={() => {
              setRead(new Set(items.map((i) => i.id)));
              onMarkAllRead?.(unreadIds);
            }}
            className="min-h-9 rounded px-2 text-xs font-medium text-primary transition-transform hover:underline active:scale-95 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Mark all read
          </button>
        </div>
        <ul>
          {items.map((n) => {
            const isRead = read.has(n.id);
            return (
              <li key={n.id}>
                <button
                  type="button"
                  onClick={() => {
                    if (isRead) return;
                    setRead((s) => new Set(s).add(n.id));
                    onRead?.(n.id);
                  }}
                  className="flex min-h-11 w-full items-start gap-3 px-3 py-2.5 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  <span aria-hidden="true" className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    <KitIcon name={n.icon ?? "bell"} size={14} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={cn("block text-sm", isRead ? "text-muted-foreground" : "font-semibold")}>{n.title}</span>
                    {n.description && <span className="block truncate text-xs text-muted-foreground">{n.description}</span>}
                  </span>
                  <span className="flex shrink-0 flex-col items-end gap-1">
                    <span className="text-[11px] text-muted-foreground">{n.time}</span>
                    {!isRead && <span role="img" aria-label="Unread" className="size-1.5 rounded-full bg-primary" />}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {unreadIds.length === 0 && <p className="border-t border-border px-3 py-2 text-center text-xs text-muted-foreground">You are all caught up.</p>}
      </PopoverContent>
    </Popover>
  );
}

export { NotificationPopover };
