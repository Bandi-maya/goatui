"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";
import { springSnappy, type LoaderBaseProps } from "../lib/loader-utils";
import { ALERT_TONES, type AlertTone } from "./alert-tones";

export interface AlertBannerProps extends Omit<LoaderBaseProps, "children" | "title"> {
  /** Controlled visibility. */
  open: boolean;
  tone?: AlertTone;
  message: string;
  action?: { label: string; onClick: () => void };
  /** Shows a close button when provided. */
  onDismiss?: () => void;
}

/** Full-width dismissible banner that slides in. */
export const AlertBanner = React.forwardRef<HTMLDivElement, AlertBannerProps>(
  ({ open, tone = "info", message, action, onDismiss, className, label, ...props }, ref) => {
    const t = ALERT_TONES[tone];
    return (
      <div ref={ref} className={cn("box-border w-full", className)} {...props}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              role={tone === "danger" ? "alert" : "status"}
              aria-label={label}
              className={cn("box-border flex items-center gap-3 overflow-hidden rounded-lg border px-3 py-2", t.box)}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={springSnappy}
            >
              <span aria-hidden="true" className={cn("h-2 w-2 shrink-0 rounded-full", t.dot)} />
              <span className="min-w-0 flex-1 text-sm text-foreground">{message}</span>
              {action && (
                <button type="button" onClick={action.onClick} className={cn("appearance-none border-0 bg-transparent p-0 text-xs font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", t.text)}>
                  {action.label}
                </button>
              )}
              {onDismiss && (
                <button type="button" aria-label="Dismiss" onClick={onDismiss} className="grid h-6 w-6 shrink-0 appearance-none place-items-center rounded-md border-0 bg-transparent p-0 text-muted-foreground transition-transform active:scale-90 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">
                  <XIcon className="h-3.5 w-3.5" />
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  },
);
AlertBanner.displayName = "AlertBanner";
