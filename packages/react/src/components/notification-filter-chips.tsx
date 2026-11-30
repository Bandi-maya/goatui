"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { AtSignIcon, BellIcon, UserPlusIcon } from "../lib/icons";

export interface NotificationFilter {
  id: string;
  label: string;
  icon?: "all" | "mention" | "invite";
  count?: number;
}

export interface NotificationFilterChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  filters?: NotificationFilter[];
  activeId?: string;
  defaultActiveId?: string;
  onSelect?: (id: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const ICONS: Record<string, React.ReactNode> = {
  all: <BellIcon className="h-3.5 w-3.5" />,
  mention: <AtSignIcon className="h-3.5 w-3.5" />,
  invite: <UserPlusIcon className="h-3.5 w-3.5" />,
};

const DEFAULT_FILTERS: NotificationFilter[] = [
  { id: "all", label: "All", icon: "all", count: 9 },
  { id: "mentions", label: "Mentions", icon: "mention", count: 3 },
  { id: "invites", label: "Invites", icon: "invite", count: 1 },
  { id: "system", label: "System", count: 5 },
];

const NotificationFilterChips = React.forwardRef<HTMLDivElement, NotificationFilterChipsProps>(
  ({ filters = DEFAULT_FILTERS, activeId, defaultActiveId = "all", onSelect, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [internal, setInternal] = React.useState(defaultActiveId);
    const active = activeId ?? internal;

    return (
      <div ref={ref} role="tablist" aria-label="Notification filters" className={cn("flex w-full max-w-md gap-1.5 overflow-x-auto rounded-2xl border border-border bg-card p-1.5 shadow-sm", className)} {...props}>
        {filters.map((f) => {
          const isActive = f.id === active;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => { setInternal(f.id); onSelect?.(f.id); }}
              className={cn("relative flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-medium transition-colors", isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
            >
              {isActive ? (
                <motion.span
                  layoutId={reduce ? undefined : "notif-filter-pill"}
                  className="absolute inset-0 rounded-xl bg-primary"
                  transition={reduce ? { duration: 0 } : SPRING}
                  aria-hidden
                />
              ) : null}
              <span className="relative flex items-center gap-1.5">
                {ICONS[f.icon ?? "all"]}
                {f.label}
                {typeof f.count === "number" ? (
                  <span className={cn("rounded-full px-1.5 text-[10px] font-semibold tabular-nums", isActive ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground")}>
                    {f.count}
                  </span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
    );
  }
);
NotificationFilterChips.displayName = "NotificationFilterChips";

export { NotificationFilterChips };
