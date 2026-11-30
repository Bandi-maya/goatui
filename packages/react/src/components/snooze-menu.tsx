"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BellOffIcon, CheckIcon, ClockIcon, MoonIcon } from "../lib/icons";

export interface SnoozeOption {
  id: string;
  label: string;
  detail?: string;
}

export interface SnoozeMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  options?: SnoozeOption[];
  snoozedUntilLabel?: string;
  onSnooze?: (id: string) => void;
  onResume?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_OPTIONS: SnoozeOption[] = [
  { id: "1h", label: "For 1 hour", detail: "Back at 3:42 PM" },
  { id: "tonight", label: "Until this evening", detail: "Back at 6:00 PM" },
  { id: "tomorrow", label: "Until tomorrow", detail: "Back at 9:00 AM" },
  { id: "week", label: "For a week", detail: "Back next Monday" },
];

const SnoozeMenu = React.forwardRef<HTMLDivElement, SnoozeMenuProps>(
  ({ options = DEFAULT_OPTIONS, snoozedUntilLabel, onSnooze, onResume, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [picked, setPicked] = React.useState<string | null>(null);
    const snoozed = picked !== null || Boolean(snoozedUntilLabel);
    const pickedOption = options.find((o) => o.id === picked);

    return (
      <div ref={ref} className={cn("w-full max-w-xs overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-lg", className)} {...props}>
        {snoozed ? (
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={reduce ? { duration: 0 } : SPRING}
            className="p-4 text-center"
          >
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-warning/15 text-warning">
              <MoonIcon className="h-5 w-5" />
            </span>
            <p className="mt-2 text-sm font-semibold tracking-tight">Notifications snoozed</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{snoozedUntilLabel ?? pickedOption?.detail ?? "Quiet for now."}</p>
            <button
              type="button"
              onClick={() => { setPicked(null); onResume?.(); }}
              className="mt-3 text-xs font-medium text-primary hover:underline"
            >
              Resume notifications
            </button>
          </motion.div>
        ) : (
          <>
            <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
              <BellOffIcon className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm font-semibold tracking-tight">Snooze notifications</p>
            </div>
            <ul className="p-1.5">
              {options.map((o) => (
                <li key={o.id}>
                  <button
                    type="button"
                    onClick={() => { setPicked(o.id); onSnooze?.(o.id); }}
                    className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left hover:bg-muted"
                  >
                    <ClockIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium">{o.label}</span>
                      {o.detail ? <span className="block text-[11px] text-muted-foreground">{o.detail}</span> : null}
                    </span>
                    <CheckIcon className="h-3.5 w-3.5 text-primary opacity-0" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    );
  }
);
SnoozeMenu.displayName = "SnoozeMenu";

export { SnoozeMenu };
