"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, Tick01Icon, Clock01Icon, Download01Icon } from "@hugeicons/core-free-icons";

export interface NotificationItem {
  id: string | number;
  title: string;
  body?: string;
  time: string;
  unread?: boolean;
  icon?: typeof Tick01Icon;
}

export interface NotificationListProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: NotificationItem[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, small travel, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const EXIT = { duration: 0.16, ease: EASE_OUT };

function defaultItems(): NotificationItem[] {
  return [
    { id: 1, title: "Build finished", body: "goatui.vercel.app deployed in 42s", time: "2m", unread: true, icon: Tick01Icon },
    { id: 2, title: "New comment", body: "Arjun: nice range band fix", time: "26m", unread: true, icon: Clock01Icon },
    { id: 3, title: "Tokens exported", body: "tokens.json is ready", time: "1h", unread: false, icon: Download01Icon },
    { id: 4, title: "Reminder", body: "Harvest review at 5pm", time: "3h", unread: false, icon: Clock01Icon },
  ];
}

const NotificationList = React.forwardRef<HTMLDivElement, NotificationListProps>(
  ({ className, items = defaultItems(), title = "Notifications", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [list, setList] = React.useState(items);

    const dismiss = (id: NotificationItem["id"]) =>
      setList((cur) => cur.filter((n) => n.id !== id));
    const markAllRead = () =>
      setList((cur) => cur.map((n) => ({ ...n, unread: false })));

    const unread = list.filter((n) => n.unread).length;

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="mb-2.5 sm:mb-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
          <div className="flex items-center gap-1.5">
            <h3 className="text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
            {unread > 0 && (
              <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary tabular-nums">
                {unread}
              </span>
            )}
          </div>
          {unread > 0 && (
            <button
              type="button"
              onClick={markAllRead}
              className="whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              Mark all read
            </button>
          )}
        </div>
        <ul className="space-y-1">
          <AnimatePresence initial={false}>
            {list.map((n) => (
              <motion.li
                key={n.id}
                layout={!reduceMotion}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 24, height: 0, marginTop: 0, marginBottom: 0 }}
                transition={EXIT}
                className={clsx(
                  "group flex items-start gap-2.5 rounded-lg border px-2.5 py-2 transition-colors",
                  n.unread ? "border-primary/20 bg-primary/[0.04]" : "border-transparent hover:bg-muted/60"
                )}
              >
                {n.icon && (
                  <span className="mt-0.5 hidden h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground min-[420px]:flex">
                    <HugeiconsIcon icon={n.icon} size={12} strokeWidth={2} />
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="text-xs sm:text-sm font-semibold leading-snug text-foreground">{n.title}</span>
                    {n.unread && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />}
                  </span>
                  {n.body && (
                    <span className="block text-[11px] sm:text-xs leading-snug text-muted-foreground">{n.body}</span>
                  )}
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1">
                  <span className="text-[10px] text-muted-foreground tabular-nums">{n.time}</span>
                  <button
                    type="button"
                    onClick={() => dismiss(n.id)}
                    aria-label="Dismiss notification"
                    className="flex h-5 w-5 items-center justify-center rounded-full text-muted-foreground/60 outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <HugeiconsIcon icon={Cancel01Icon} size={11} strokeWidth={2} />
                  </button>
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {list.length === 0 && (
          <p className="py-4 text-center text-xs sm:text-sm text-muted-foreground">All caught up.</p>
        )}
      </div>
    );
  }
);
NotificationList.displayName = "NotificationList";

export default NotificationList;
