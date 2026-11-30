"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ActivityEvent {
  id: string;
  actor: string;
  actorInitials: string;
  verb: string;
  target: string;
  timeLabel: string;
  tint?: string;
}

export interface ActivityGroup {
  id: string;
  label: string;
  events: ActivityEvent[];
}

export interface ActivityGroupListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  groups?: ActivityGroup[];
  onOpenEvent?: (id: string) => void;
  onOpenActor?: (actor: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_GROUPS: ActivityGroup[] = [
  {
    id: "today",
    label: "Today",
    events: [
      { id: "a1", actor: "Meera Shah", actorInitials: "MS", verb: "commented on", target: "Onboarding copy", timeLabel: "2h ago", tint: "hsl(221 83% 53%)" },
      { id: "a2", actor: "Ravi Iyer", actorInitials: "RI", verb: "moved", target: "Launch checklist", timeLabel: "4h ago", tint: "hsl(160 84% 39%)" },
    ],
  },
  {
    id: "week",
    label: "This week",
    events: [
      { id: "a3", actor: "Ana Ruiz", actorInitials: "AR", verb: "created", target: "Q1 roadmap", timeLabel: "Tue", tint: "hsl(38 92% 50%)" },
    ],
  },
];

const ActivityGroupList = React.forwardRef<HTMLDivElement, ActivityGroupListProps>(
  ({ groups = DEFAULT_GROUPS, onOpenEvent, onOpenActor, className, ...props }, ref) => {
    const reduce = useReducedMotion();

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        {groups.map((g, gi) => (
          <section key={g.id} className={cn(gi > 0 && "mt-4")}>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{g.label}</p>
            <ol className="mt-2">
              {g.events.map((e, i) => (
                <motion.li
                  key={e.id}
                  initial={reduce ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...(reduce ? { duration: 0 } : SPRING), delay: reduce ? 0 : i * 0.05 }}
                  className="relative flex gap-3 pb-4 last:pb-0"
                >
                  {i < g.events.length - 1 ? (
                    <span aria-hidden className="absolute left-[15px] top-8 h-[calc(100%-32px)] w-0.5 rounded-full bg-border" />
                  ) : null}
                  <button
                    type="button"
                    aria-label={`Open ${e.actor}`}
                    onClick={() => onOpenActor?.(e.actor)}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-card"
                    style={{ backgroundColor: e.tint ?? "hsl(var(--goat-primary))" }}
                  >
                    {e.actorInitials}
                  </button>
                  <button type="button" onClick={() => onOpenEvent?.(e.id)} className="min-w-0 flex-1 pt-1 text-left">
                    <span className="block text-sm">
                      <span className="font-medium">{e.actor}</span>{" "}
                      <span className="text-muted-foreground">{e.verb}</span>{" "}
                      <span className="font-medium text-primary">{e.target}</span>
                    </span>
                    <span className="text-[11px] text-muted-foreground">{e.timeLabel}</span>
                  </button>
                </motion.li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    );
  }
);
ActivityGroupList.displayName = "ActivityGroupList";

export { ActivityGroupList };
