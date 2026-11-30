"use client";
import * as React from "react";
import { motion, useMotionValue, useTransform, type PanInfo } from "framer-motion";
import { cn } from "../lib/utils";

export interface DismissChipProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  onDismiss: () => void;
  /** Drag distance in px that dismisses the chip. */
  threshold?: number;
  /** Accessible label for the close button. */
  dismissLabel?: string;
}

/** Chip you can drag sideways to dismiss, or close with its button. */
const DismissChip = React.forwardRef<HTMLDivElement, DismissChipProps>(
  ({ onDismiss, threshold = 80, dismissLabel = "Dismiss", className, children, ...props }, ref) => {
    const x = useMotionValue(0);
    const opacity = useTransform(x, [-threshold * 1.5, 0, threshold * 1.5], [0.2, 1, 0.2]);
    const end = (_: unknown, info: PanInfo) => {
      if (Math.abs(info.offset.x) >= threshold) onDismiss();
    };
    return (
      <motion.div
        ref={ref}
        drag="x"
        dragSnapToOrigin
        dragElastic={0.4}
        style={{ x, opacity }}
        onDragEnd={end}
        className={cn("inline-flex cursor-grab items-center gap-2 rounded-full border border-border bg-secondary py-1 pl-3 pr-1 text-sm text-secondary-foreground active:cursor-grabbing", className)}
        {...props}
      >
        <span>{children}</span>
        <button
          type="button"
          aria-label={dismissLabel}
          onClick={onDismiss}
          className="grid size-6 place-items-center rounded-full hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span aria-hidden>×</span>
        </button>
      </motion.div>
    );
  }
);
DismissChip.displayName = "DismissChip";
export { DismissChip };
