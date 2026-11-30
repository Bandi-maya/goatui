"use client";
import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SwipeAction {
  id: string;
  label: string;
  onSelect: () => void;
  /** "destructive" colours the action red. */
  tone?: "default" | "destructive";
}

export interface SwipeActionsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  actions: SwipeAction[];
  /** Controlled open state. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Width of each action in px. */
  actionWidth?: number;
}

/**
 * List row that reveals actions when dragged left. A "More actions" toggle does the same
 * from the keyboard, and the actions stay in the tab order only while open.
 */
const SwipeActionsRow = React.forwardRef<HTMLDivElement, SwipeActionsRowProps>(
  ({ actions, open, defaultOpen = false, onOpenChange, actionWidth = 76, className, children, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const set = (v: boolean) => {
      if (open === undefined) setInner(v);
      onOpenChange?.(v);
    };
    const total = actionWidth * actions.length;
    return (
      <div ref={ref} className={cn("relative overflow-hidden rounded-lg border border-border bg-card text-card-foreground", className)} {...props}>
        <div className="absolute inset-y-0 right-0 flex" style={{ width: total }} data-swipe-actions aria-hidden={!isOpen}>
          {actions.map((a) => (
            <button
              key={a.id}
              type="button"
              tabIndex={isOpen ? 0 : -1}
              onClick={() => {
                a.onSelect();
                set(false);
              }}
              className={cn(
                "flex-1 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                a.tone === "destructive" ? "bg-destructive text-destructive-foreground" : "bg-secondary text-secondary-foreground"
              )}
            >
              {a.label}
            </button>
          ))}
        </div>
        <motion.div
          data-swipe-front
          drag="x"
          dragConstraints={{ left: -total, right: 0 }}
          dragElastic={0.1}
          animate={{ x: isOpen ? -total : 0 }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 38 }}
          onDragEnd={(_, info) => set(info.offset.x < -total / 3 || info.velocity.x < -400 ? true : false)}
          className="relative flex items-center gap-2 bg-card px-4 py-3"
        >
          <div className="flex-1">{children}</div>
          <button
            type="button"
            aria-expanded={isOpen}
            onClick={() => set(!isOpen)}
            className="grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="sr-only">{isOpen ? "Hide actions" : "More actions"}</span>
            <span aria-hidden>⋯</span>
          </button>
        </motion.div>
      </div>
    );
  }
);
SwipeActionsRow.displayName = "SwipeActionsRow";
export { SwipeActionsRow };
