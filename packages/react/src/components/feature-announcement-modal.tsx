"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon, RocketIcon, XIcon } from "../lib/icons";
import { Button } from "./button";

export interface FeatureAnnouncementModalProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  open?: boolean;
  versionLabel?: string;
  title?: string;
  features?: string[];
  tryLabel?: string;
  dismissLabel?: string;
  onClose?: () => void;
  onTry?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_FEATURES = [
  "Boards now load twice as fast",
  "Group tasks into sections",
  "Share a read-only link with anyone",
];

const FeatureAnnouncementModal = React.forwardRef<HTMLDivElement, FeatureAnnouncementModalProps>(
  ({
    open = false,
    versionLabel = "New in 2.4",
    title = "A faster, tidier workspace",
    features = DEFAULT_FEATURES,
    tryLabel = "Try it now",
    dismissLabel = "Not now",
    onClose,
    onTry,
    className,
    ...props
  }, ref) => {
    const reduce = useReducedMotion();

    return (
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            onClick={onClose}
          >
            <motion.div
              ref={ref}
              role="dialog"
              aria-modal="true"
              aria-label={title}
              initial={reduce ? false : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={reduce ? { duration: 0 } : SPRING}
              onClick={(e) => e.stopPropagation()}
              className={cn("w-full max-w-sm overflow-hidden rounded-2xl bg-popover text-popover-foreground shadow-xl", className)}
              {...props}
            >
              <div className="relative flex h-28 items-center justify-center bg-primary/10">
                <motion.div
                  initial={reduce ? false : { scale: 0.6, rotate: -8, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{ ...(reduce ? { duration: 0 } : SPRING), delay: reduce ? 0 : 0.08 }}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl bg-card text-primary shadow-sm"
                >
                  <RocketIcon className="h-6 w-6" />
                </motion.div>
                <button type="button" aria-label="Close" onClick={onClose} className="absolute right-3 top-3 rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                  <XIcon className="h-4 w-4" />
                </button>
              </div>
              <div className="p-5">
                <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">{versionLabel}</span>
                <p className="mt-2 text-lg font-semibold tracking-tight">{title}</p>
                <ul className="mt-3 grid gap-2">
                  {features.map((f, i) => (
                    <motion.li
                      key={f}
                      initial={reduce ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ ...(reduce ? { duration: 0 } : SPRING), delay: reduce ? 0 : 0.12 + i * 0.05 }}
                      className="flex items-start gap-2 text-sm"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      <span>{f}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <Button variant="outline" onClick={onClose}>{dismissLabel}</Button>
                  <Button onClick={onTry}>{tryLabel}</Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    );
  }
);
FeatureAnnouncementModal.displayName = "FeatureAnnouncementModal";

export { FeatureAnnouncementModal };
