"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InboxNote {
  id: string | number;
  title: string;
  body: string;
  time: string;
  unread?: boolean;
  kind?: "comment" | "like" | "system";
}

export interface InboxNotificationCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  title?: string;
  items?: readonly InboxNote[];
  defaultItems?: readonly InboxNote[];
  onItemsChange?: (items: InboxNote[]) => void;
  markAllLabel?: string;
  emptyText?: string;
}

/** An inbox list with unread dots, per-item dismiss and a mark-all-read action. */
const InboxNotificationCard = React.forwardRef<HTMLDivElement, InboxNotificationCardProps>(
  ({ title = "Inbox", items, defaultItems = [], onItemsChange, markAllLabel = "Mark all read", emptyText = "Nothing left. Enjoy the quiet.", className, ...props }, ref) => {
    const [inner, setInner] = React.useState<InboxNote[]>([...defaultItems]);
    const notes = items ? [...items] : inner;
    const update = (next: InboxNote[]) => {
      if (!items) setInner(next);
      onItemsChange?.(next);
    };
    const unread = notes.filter((n) => n.unread).length;
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <header className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-foreground">{title}</h3>
            <p className="text-xs text-muted-foreground">{unread ? `${unread} unread` : "All caught up"}</p>
          </div>
          <button
            type="button"
            disabled={!unread}
            onClick={() => update(notes.map((n) => ({ ...n, unread: false })))}
            className="flex h-11 items-center rounded-md px-3 text-xs font-semibold text-primary transition-colors hover:bg-muted disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {markAllLabel}
          </button>
        </header>
        <ul className="mt-2 space-y-1">
          {notes.map((n) => (
            <li key={n.id} className={cn("flex items-center gap-2.5 rounded-lg p-2", n.unread && "bg-muted/60")}>
              <span
                aria-hidden="true"
                className={cn(
                  "h-2 w-2 shrink-0 rounded-full",
                  n.kind === "like" ? "bg-destructive" : n.kind === "system" ? "bg-muted-foreground/50" : "bg-primary",
                  !n.unread && "opacity-30"
                )}
              />
              <div className="min-w-0 flex-1">
                <strong className="block truncate text-xs font-semibold text-foreground">{n.title}</strong>
                <span className="block truncate text-[11px] text-muted-foreground">{n.body}</span>
              </div>
              <time className="shrink-0 text-[10px] tabular-nums text-muted-foreground">{n.time}</time>
              <button
                type="button"
                aria-label={"Dismiss " + n.title}
                onClick={() => update(notes.filter((x) => x.id !== n.id))}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </li>
          ))}
          {!notes.length && <li className="py-6 text-center text-xs text-muted-foreground">{emptyText}</li>}
        </ul>
      </div>
    );
  }
);
InboxNotificationCard.displayName = "InboxNotificationCard";

export { InboxNotificationCard };
