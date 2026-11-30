"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Button } from "./button";

export interface CoachMarkRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface CoachMark {
  id: string;
  title: string;
  body: string;
  /** Spotlight target in px, relative to the viewport. Defaults to a centred box. */
  rect?: CoachMarkRect;
}

export interface CoachMarksProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  open?: boolean;
  marks?: CoachMark[];
  initialMark?: number;
  onMarkChange?: (index: number) => void;
  onDone?: () => void;
  onSkip?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_MARKS: CoachMark[] = [
  { id: "compose", title: "Compose here", body: "Start a new message from this button, anywhere in the app." },
  { id: "filters", title: "Filter the noise", body: "Saved filters pin your favourite views to the top." },
];

const CoachMarks = React.forwardRef<HTMLDivElement, CoachMarksProps>(
  ({ open = true, marks = DEFAULT_MARKS, initialMark = 0, onMarkChange, onDone, onSkip, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [index, setIndex] = React.useState(Math.min(Math.max(initialMark, 0), marks.length - 1));
    const mark = marks[index];
    const last = index === marks.length - 1;

    if (!open || !mark) return null;

    const rect = mark.rect ?? { x: 140, y: 120, width: 80, height: 40 };

    const go = (next: number) => {
      const clamped = Math.min(Math.max(next, 0), marks.length - 1);
      setIndex(clamped);
      onMarkChange?.(clamped);
    };

    return (
      <div ref={ref} role="dialog" aria-label={`Tip ${index + 1} of ${marks.length}: ${mark.title}`} className={cn("fixed inset-0 z-50", className)} {...props}>
        <motion.div
          aria-hidden
          className="absolute rounded-xl"
          style={{
            left: rect.x - 6,
            top: rect.y - 6,
            width: rect.width + 12,
            height: rect.height + 12,
            boxShadow: "0 0 0 9999px hsl(var(--goat-foreground) / 0.45)",
          }}
          initial={false}
          animate={{ left: rect.x - 6, top: rect.y - 6, width: rect.width + 12, height: rect.height + 12 }}
          transition={reduce ? { duration: 0 } : SPRING}
        />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mark.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={reduce ? { duration: 0 } : SPRING}
            className="absolute w-64 rounded-2xl border border-border bg-popover p-4 text-popover-foreground shadow-lg"
            style={{
              left: Math.max(12, rect.x + rect.width / 2 - 128),
              top: rect.y + rect.height + 14,
            }}
          >
            <p className="text-sm font-semibold tracking-tight">{mark.title}</p>
            <p className="mt-1 text-xs text-muted-foreground">{mark.body}</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="text-[11px] text-muted-foreground tabular-nums">{index + 1}/{marks.length}</span>
              <button type="button" onClick={onSkip} className="ml-1 text-[11px] font-medium text-muted-foreground hover:text-foreground">Skip tour</button>
              <Button size="sm" className="ml-auto" onClick={() => (last ? onDone?.() : go(index + 1))}>
                {last ? "Got it" : "Next"}
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }
);
CoachMarks.displayName = "CoachMarks";

export { CoachMarks };
