"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { modalBtnGhost, modalBtnPrimary } from "../lib/modal-core";

export interface ConsentBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  open?: boolean;
  defaultOpen?: boolean;
  title?: React.ReactNode;
  message: React.ReactNode;
  acceptLabel?: string;
  declineLabel?: string;
  onAccept?: () => void;
  onDecline?: () => void;
  /** Where the bar is pinned. */
  position?: "top" | "bottom";
  /** Pin to the viewport. Turn off to place the bar in normal flow. */
  fixed?: boolean;
}

/** A banner for cookie or policy consent. Not a modal, so the page stays usable. Dismisses itself on a choice. */
const ConsentBar = React.forwardRef<HTMLDivElement, ConsentBarProps>(
  ({ open, defaultOpen = true, title, message, acceptLabel = "Accept", declineLabel = "Decline", onAccept, onDecline, position = "bottom", fixed = true, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const reduce = useReducedMotion();
    const dir = position === "bottom" ? 1 : -1;
    return (
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={ref}
            role="region"
            aria-label={typeof title === "string" ? title : "Consent"}
            initial={reduce ? { opacity: 0 } : { y: 40 * dir, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: 40 * dir, opacity: 0 }}
            className={cn("z-40 flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-lg sm:flex-row sm:items-center", fixed && cn("fixed inset-x-4 mx-auto max-w-3xl", position === "bottom" ? "bottom-4" : "top-4"), className)}
            {...(props as object)}
          >
            <div className="flex-1 text-sm">
              {title && <p className="font-semibold">{title}</p>}
              <p className="text-muted-foreground">{message}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" className={modalBtnGhost} onClick={() => (setInner(false), onDecline?.())}>{declineLabel}</button>
              <button type="button" className={modalBtnPrimary} onClick={() => (setInner(false), onAccept?.())}>{acceptLabel}</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }
);
ConsentBar.displayName = "ConsentBar";

export { ConsentBar };
