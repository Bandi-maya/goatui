"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { AlertTriangleIcon, CheckIcon, InfoIcon, XIcon } from "../lib/icons";
import { Button } from "./button";

export type BannerTone = "info" | "warning" | "success";

export interface InlineBannerActionsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  tone?: BannerTone;
  title?: string;
  message?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
  onDismiss?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const TONE_STYLES: Record<BannerTone, { box: string; icon: React.ReactNode }> = {
  info: { box: "border-primary/40 bg-primary/[0.06]", icon: <InfoIcon className="h-4.5 w-4.5 text-primary" /> },
  warning: { box: "border-warning/50 bg-warning/[0.08]", icon: <AlertTriangleIcon className="h-4.5 w-4.5 text-warning" /> },
  success: { box: "border-success/50 bg-success/[0.08]", icon: <CheckIcon className="h-4.5 w-4.5 text-success" /> },
};

const InlineBannerActions = React.forwardRef<HTMLDivElement, InlineBannerActionsProps>(
  ({
    tone = "info",
    title = "Scheduled maintenance",
    message = "Exports will be paused on Sunday from 2 to 3 AM. Everything else keeps working.",
    primaryLabel = "View status page",
    secondaryLabel = "Remind me later",
    onPrimary,
    onSecondary,
    onDismiss,
    className,
    ...props
  }, ref) => {
    const reduce = useReducedMotion();
    const [visible, setVisible] = React.useState(true);
    const styles = TONE_STYLES[tone];

    return (
      <AnimatePresence initial={false}>
        {visible ? (
          <motion.div
            ref={ref}
            role={tone === "warning" ? "alert" : "status"}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={reduce ? { duration: 0 } : SPRING}
            className="w-full max-w-2xl overflow-hidden"
          >
            <div className={cn("flex items-start gap-3 rounded-2xl border p-4", styles.box, className)} {...props}>
              <span className="mt-0.5 shrink-0">{styles.icon}</span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold tracking-tight">{title}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{message}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <Button size="sm" onClick={onPrimary}>{primaryLabel}</Button>
                  {secondaryLabel ? (
                    <Button size="sm" variant="ghost" onClick={onSecondary}>{secondaryLabel}</Button>
                  ) : null}
                </div>
              </div>
              <button
                type="button"
                aria-label="Dismiss banner"
                onClick={() => { setVisible(false); onDismiss?.(); }}
                className="shrink-0 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    );
  }
);
InlineBannerActions.displayName = "InlineBannerActions";

export { InlineBannerActions };
