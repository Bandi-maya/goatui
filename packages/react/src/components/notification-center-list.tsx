"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ArchiveIcon, AtSignIcon, BellIcon, CheckIcon, UserPlusIcon } from "../lib/icons";

export interface CenterNotification {
  id: string;
  kind?: "mention" | "invite" | "system";
  title: string;
  body?: string;
  timeLabel: string;
  unread?: boolean;
}

export interface NotificationGroup {
  id: string;
  label: string;
  items: CenterNotification[];
}

export interface NotificationCenterListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  groups?: NotificationGroup[];
  onOpen?: (id: string) => void;
  onMarkRead?: (id: string) => void;
  onArchive?: (id: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const KIND_ICON: Record<string, React.ReactNode> = {
  mention: <AtSignIcon className="h-4 w-4" />,
  invite: <UserPlusIcon className="h-4 w-4" />,
  system: <BellIcon className="h-4 w-4" />,
};

const DEFAULT_GROUPS: NotificationGroup[] = [
  {
    id: "today",
    label: "Today",
    items: [
      { id: "n1", kind: "mention", title: "Meera mentioned you", body: "Can you review the new onboarding copy?", timeLabel: "9:41 AM", unread: true },
      { id: "n2", kind: "invite", title: "Ravi invited you", body: "Join the Launch Plan project.", timeLabel: "8:05 AM", unread: true },
    ],
  },
  {
    id: "earlier",
    label: "Earlier",
    items: [
      { id: "n3", kind: "system", title: "Export ready", body: "Your November report finished generating.", timeLabel: "Yesterday" },
    ],
  },
];

const NotificationCenterList = React.forwardRef<HTMLDivElement, NotificationCenterListProps>(
  ({ groups = DEFAULT_GROUPS, onOpen, onMarkRead, onArchive, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [readIds, setReadIds] = React.useState<ReadonlySet<string>>(
      () => new Set(groups.flatMap((g) => g.items.filter((i) => !i.unread).map((i) => i.id)))
    );
    const [archivedIds, setArchivedIds] = React.useState<ReadonlySet<string>>(new Set());

    const markRead = (id: string) => {
      setReadIds((prev) => new Set(prev).add(id));
      onMarkRead?.(id);
    };

    return (
      <div ref={ref} className={cn("w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card shadow-sm", className)} {...props}>
        {groups.map((g) => {
          const visible = g.items.filter((i) => !archivedIds.has(i.id));
          if (!visible.length) return null;
          return (
            <section key={g.id}>
              <p className="border-b border-border bg-muted/40 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{g.label}</p>
              <ul className="divide-y divide-border">
                {visible.map((n) => {
                  const unread = !readIds.has(n.id);
                  return (
                    <motion.li
                      key={n.id}
                      layout={!reduce}
                      exit={{ opacity: 0 }}
                      className={cn("group flex items-start gap-3 px-4 py-3", unread && "bg-primary/[0.04]")}
                    >
                      <span className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl", unread ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground")}>
                        {KIND_ICON[n.kind ?? "system"]}
                      </span>
                      <button type="button" onClick={() => { markRead(n.id); onOpen?.(n.id); }} className="min-w-0 flex-1 text-left">
                        <span className="flex items-center gap-2">
                          <span className={cn("truncate text-sm", unread ? "font-semibold" : "font-medium")}>{n.title}</span>
                          {unread ? <span aria-label="Unread" className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" /> : null}
                        </span>
                        {n.body ? <span className="mt-0.5 block truncate text-xs text-muted-foreground">{n.body}</span> : null}
                        <span className="mt-0.5 block text-[11px] text-muted-foreground">{n.timeLabel}</span>
                      </button>
                      <span className="flex shrink-0 gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                        {unread ? (
                          <button type="button" aria-label={`Mark "${n.title}" read`} onClick={() => markRead(n.id)} className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                            <CheckIcon className="h-3.5 w-3.5" />
                          </button>
                        ) : null}
                        <button
                          type="button"
                          aria-label={`Archive "${n.title}"`}
                          onClick={() => {
                            setArchivedIds((prev) => new Set(prev).add(n.id));
                            onArchive?.(n.id);
                          }}
                          className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                        >
                          <ArchiveIcon className="h-3.5 w-3.5" />
                        </button>
                      </span>
                    </motion.li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    );
  }
);
NotificationCenterList.displayName = "NotificationCenterList";

export { NotificationCenterList };
