"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { AtSignIcon, BellIcon, MailIcon } from "../lib/icons";

export interface UnreadSource {
  id: string;
  label: string;
  count: number;
  icon?: "bell" | "mail" | "mention";
  tint?: string;
}

export interface UnreadBadgeStackProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  sources?: UnreadSource[];
  maxCount?: number;
  onOpen?: (id: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const ICONS: Record<string, React.ReactNode> = {
  bell: <BellIcon className="h-4.5 w-4.5" />,
  mail: <MailIcon className="h-4.5 w-4.5" />,
  mention: <AtSignIcon className="h-4.5 w-4.5" />,
};

const DEFAULT_SOURCES: UnreadSource[] = [
  { id: "mentions", label: "Mentions", count: 3, icon: "mention", tint: "hsl(221 83% 53%)" },
  { id: "inbox", label: "Inbox", count: 12, icon: "mail", tint: "hsl(160 84% 39%)" },
  { id: "updates", label: "Updates", count: 104, icon: "bell", tint: "hsl(38 92% 50%)" },
];

const UnreadBadgeStack = React.forwardRef<HTMLDivElement, UnreadBadgeStackProps>(
  ({ sources = DEFAULT_SOURCES, maxCount = 99, onOpen, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const total = sources.reduce((sum, s) => sum + s.count, 0);
    const fmt = (n: number) => (n > maxCount ? `${maxCount}+` : `${n}`);

    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <div className="flex items-baseline justify-between">
          <p className="text-sm font-semibold tracking-tight">Unread</p>
          <p className="text-xs text-muted-foreground tabular-nums">{fmt(total)} total</p>
        </div>
        <div className="mt-3 flex gap-2">
          {sources.map((s, i) => (
            <motion.button
              key={s.id}
              type="button"
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...(reduce ? { duration: 0 } : SPRING), delay: reduce ? 0 : i * 0.05 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              onClick={() => onOpen?.(s.id)}
              aria-label={`${s.label}: ${fmt(s.count)} unread`}
              className="relative flex flex-1 flex-col items-center gap-1.5 rounded-xl border border-border px-2 py-3 hover:bg-muted/40"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl text-card" style={{ backgroundColor: s.tint ?? "hsl(var(--goat-primary))" }}>
                {ICONS[s.icon ?? "bell"]}
              </span>
              <motion.span
                key={s.count}
                initial={reduce ? false : { scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={reduce ? { duration: 0 } : SPRING}
                className={cn(
                  "absolute -top-1.5 right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 text-[10px] font-bold text-card",
                  s.count > 0 ? "bg-destructive" : "bg-muted-foreground/40"
                )}
              >
                {fmt(s.count)}
              </motion.span>
              <span className="text-[11px] font-medium text-muted-foreground">{s.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }
);
UnreadBadgeStack.displayName = "UnreadBadgeStack";

export { UnreadBadgeStack };
