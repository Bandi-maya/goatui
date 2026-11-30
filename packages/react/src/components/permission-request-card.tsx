"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BellIcon, ChevronDownIcon } from "../lib/icons";
import { Button } from "./button";

export interface PermissionRequestCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  title?: string;
  rationale?: string;
  whyLabel?: string;
  whyDetail?: string;
  icon?: React.ReactNode;
  allowLabel?: string;
  laterLabel?: string;
  onAllow?: () => void;
  onLater?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const PermissionRequestCard = React.forwardRef<HTMLDivElement, PermissionRequestCardProps>(
  ({
    title = "Enable notifications",
    rationale = "Get a ping when someone mentions you or a build finishes.",
    whyLabel = "Why we ask",
    whyDetail = "Notifications are delivered by your browser or OS. We only send the ones you turn on, and you can mute any channel later in settings.",
    icon,
    allowLabel = "Allow",
    laterLabel = "Maybe later",
    onAllow,
    onLater,
    className,
    ...props
  }, ref) => {
    const reduce = useReducedMotion();
    const [whyOpen, setWhyOpen] = React.useState(false);

    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card p-5 text-center shadow-sm", className)} {...props}>
        <motion.div
          initial={reduce ? false : { scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={reduce ? { duration: 0 } : SPRING}
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary"
        >
          {icon ?? <BellIcon className="h-6 w-6" />}
        </motion.div>
        <p className="mt-3 font-semibold tracking-tight">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{rationale}</p>

        <button
          type="button"
          aria-expanded={whyOpen}
          onClick={() => setWhyOpen((o) => !o)}
          className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
        >
          {whyLabel}
          <ChevronDownIcon className={cn("h-3.5 w-3.5 transition-transform", whyOpen && "rotate-180")} />
        </button>
        <AnimatePresence initial={false}>
          {whyOpen ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={reduce ? { duration: 0 } : SPRING}
              className="overflow-hidden"
            >
              <p className="mt-2 rounded-xl bg-muted/50 px-3 py-2.5 text-left text-xs text-muted-foreground">{whyDetail}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button variant="outline" onClick={onLater}>{laterLabel}</Button>
          <Button onClick={onAllow}>{allowLabel}</Button>
        </div>
      </div>
    );
  }
);
PermissionRequestCard.displayName = "PermissionRequestCard";

export { PermissionRequestCard };
