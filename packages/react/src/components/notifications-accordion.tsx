"use client";

import * as React from "react";
import { cn, motion, AnimatePresence, SPRING_SNAP, SPRING_SOFT, focusRing, useT, KitIcon, type KitIconName } from "../lib/accordion-kit";

export interface NotificationItem {
  id: string;
  title: string;
  description?: string;
  time?: string;
  unread?: boolean;
  icon?: Extract<KitIconName, "chat" | "bell" | "box" | "chart" | "file">;
}

export interface NotificationsAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: readonly NotificationItem[];
  onDismiss?: (item: NotificationItem) => void;
  onRead?: (item: NotificationItem) => void;
}

/** Stacked cards with unread accents. Dismissing springs a card out sideways and the stack closes ranks. */
const NotificationsAccordion = React.forwardRef<HTMLDivElement, NotificationsAccordionProps>(({ items, onDismiss, onRead, className, ...props }, ref) => {
  const [list, setList] = React.useState<NotificationItem[]>([...items]);
  const t = useT();
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <ul className="space-y-2">
        <AnimatePresence initial={false}>
          {list.map((n) => (
            <motion.li layout key={n.id} initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 140, transition: t(SPRING_SNAP) }} transition={t(SPRING_SOFT)} className={cn("relative flex list-none items-stretch rounded-xl border bg-card text-card-foreground", n.unread ? "border-primary/50" : "border-border")}>
              {n.unread && <span aria-hidden="true" className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-primary" />}
              <button type="button" aria-label={`Mark read: ${n.title}`} onClick={() => { setList((p) => p.map((x) => (x.id === n.id ? { ...x, unread: false } : x))); onRead?.(n); }} className={cn("flex min-h-11 flex-1 items-start gap-3 rounded-l-xl p-3 text-left", focusRing)}>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-muted"><KitIcon name={n.icon ?? "bell"} size={15} /></span>
                <span className="min-w-0 flex-1">
                  <span className={cn("block text-sm", n.unread ? "font-semibold" : "font-medium")}>{n.title}</span>
                  {n.description && <span className="block text-xs text-muted-foreground">{n.description}</span>}
                </span>
                {n.time && <span className="text-xs tabular-nums text-muted-foreground">{n.time}</span>}
              </button>
              <button type="button" aria-label={`Dismiss: ${n.title}`} onClick={() => { setList((p) => p.filter((x) => x.id !== n.id)); onDismiss?.(n); }} className={cn("grid w-11 place-items-center rounded-r-xl text-muted-foreground hover:bg-muted", focusRing)}>
                <KitIcon name="x" size={13} />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {list.length === 0 && <p className="py-6 text-center text-sm text-muted-foreground">All caught up.</p>}
    </div>
  );
});
NotificationsAccordion.displayName = "NotificationsAccordion";

export { NotificationsAccordion };
