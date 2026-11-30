"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface TrayNotification {
  id: string;
  title: string;
  body?: string;
  time?: string;
  read?: boolean;
}

export interface NotificationTrayProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  notifications: TrayNotification[];
  onRead?: (id: string) => void;
  onDismiss?: (id: string) => void;
  onMarkAllRead?: () => void;
  onClearAll?: () => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  label?: string;
  emptyLabel?: string;
  align?: "start" | "end";
}

/** Bell button with an unread count that opens a tray of notifications. Escape and outside clicks close it. */
const NotificationTray = React.forwardRef<HTMLDivElement, NotificationTrayProps>(
  ({ notifications, onRead, onDismiss, onMarkAllRead, onClearAll, open, defaultOpen = false, onOpenChange, label = "Notifications", emptyLabel = "You are all caught up", align = "end", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const root = React.useRef<HTMLDivElement | null>(null);
    const btn = React.useRef<HTMLButtonElement | null>(null);
    const set = React.useCallback((v: boolean) => { setInner(v); onOpenChange?.(v); }, [onOpenChange]);
    React.useEffect(() => {
      if (!isOpen) return;
      const off = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) set(false); };
      document.addEventListener("pointerdown", off);
      return () => document.removeEventListener("pointerdown", off);
    }, [isOpen, set]);
    const unread = notifications.filter((n) => !n.read).length;
    return (
      <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} className={cn("relative inline-block", className)} onKeyDown={(e) => { if (e.key === "Escape" && isOpen) { set(false); btn.current?.focus(); } }} {...props}>
        <button ref={btn} type="button" aria-haspopup="dialog" aria-expanded={isOpen} aria-label={unread ? `${label}, ${unread} unread` : label} onClick={() => set(!isOpen)} className="relative grid size-9 place-items-center rounded-full border border-border bg-card text-card-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10 21a2 2 0 0 0 4 0" /></svg>
          {unread ? <span data-unread className="absolute -right-1 -top-1 min-w-4 rounded-full bg-primary px-1 text-[10px] font-medium leading-4 text-primary-foreground">{unread > 99 ? "99+" : unread}</span> : null}
        </button>
        {isOpen ? (
          <div role="dialog" aria-label={label} className={cn("absolute top-full z-30 mt-2 w-80 overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-lg", align === "end" ? "right-0" : "left-0")}>
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5 text-sm">
              <h2 className="font-semibold">{label}</h2>
              <span className="flex gap-3 text-xs text-muted-foreground">
                {onMarkAllRead && unread ? <button type="button" onClick={onMarkAllRead} className="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Mark all read</button> : null}
                {onClearAll && notifications.length ? <button type="button" onClick={onClearAll} className="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Clear all</button> : null}
              </span>
            </div>
            {notifications.length === 0 ? <p className="px-4 py-8 text-center text-sm text-muted-foreground">{emptyLabel}</p> : (
              <ul className="max-h-72 divide-y divide-border overflow-y-auto">
                {notifications.map((n) => (
                  <li key={n.id} data-read={!!n.read} className="flex items-start gap-2 px-4 py-3">
                    <span aria-hidden className={cn("mt-1.5 size-2 shrink-0 rounded-full", n.read ? "bg-transparent" : "bg-primary")} />
                    <button type="button" onClick={() => onRead?.(n.id)} className="min-w-0 flex-1 rounded text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <span className="flex justify-between gap-2"><span className={cn("truncate text-sm", !n.read && "font-medium")}>{n.title}</span>{n.time ? <span className="shrink-0 text-xs text-muted-foreground">{n.time}</span> : null}</span>
                      {n.body ? <span className="block truncate text-xs text-muted-foreground">{n.body}</span> : null}
                    </button>
                    {onDismiss ? <button type="button" aria-label={`Dismiss ${n.title}`} onClick={() => onDismiss(n.id)} className="leading-none text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">×</button> : null}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : null}
      </div>
    );
  }
);
NotificationTray.displayName = "NotificationTray";
export { NotificationTray };
