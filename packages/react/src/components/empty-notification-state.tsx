"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BellOffIcon, SettingsIcon } from "../lib/icons";

export interface EmptyNotificationStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  quietHoursLabel?: string;
  settingsLabel?: string;
  onOpenSettings?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const EmptyNotificationState = React.forwardRef<HTMLDivElement, EmptyNotificationStateProps>(
  ({
    title = "All caught up",
    description = "No new notifications. We will nudge you when something needs you.",
    quietHoursLabel = "Quiet hours on from 10 PM to 7 AM",
    settingsLabel = "Notification settings",
    onOpenSettings,
    className,
    ...props
  }, ref) => {
    const reduce = useReducedMotion();

    return (
      <div ref={ref} className={cn("flex w-full max-w-sm flex-col items-center rounded-2xl border border-border bg-card px-6 py-10 text-center shadow-sm", className)} {...props}>
        <motion.div
          initial={reduce ? false : { y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={reduce ? { duration: 0 } : SPRING}
          className="relative"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <BellOffIcon className="h-7 w-7" />
          </span>
          {[0, 1].map((i) => (
            <motion.span
              key={i}
              aria-hidden
              className="absolute -right-1 -top-1 text-[10px] font-bold text-muted-foreground"
              animate={reduce ? undefined : { opacity: [0, 1, 0], y: [-2 * i - 2, -8 - 2 * i] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.9 }}
            >
              z
            </motion.span>
          ))}
        </motion.div>
        <p className="mt-4 font-semibold tracking-tight">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        {quietHoursLabel ? (
          <p className="mt-4 rounded-full bg-muted/60 px-3 py-1 text-[11px] font-medium text-muted-foreground">{quietHoursLabel}</p>
        ) : null}
        <button type="button" onClick={onOpenSettings} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
          <SettingsIcon className="h-3.5 w-3.5" />
          {settingsLabel}
        </button>
      </div>
    );
  }
);
EmptyNotificationState.displayName = "EmptyNotificationState";

export { EmptyNotificationState };
