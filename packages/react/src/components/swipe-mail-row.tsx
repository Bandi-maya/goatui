"use client";

import * as React from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { cn } from "../lib/utils";
import { springSnappy, type LoaderBaseProps } from "../lib/loader-utils";

export interface SwipeMailRowProps extends Omit<LoaderBaseProps, "children" | "onSelect"> {
  sender: string;
  subject: string;
  preview?: string;
  time: string;
  unread?: boolean;
  /** Called when swiped right past the threshold or the Archive button is used. */
  onArchive: () => void;
  /** Called when swiped left past the threshold or the Snooze button is used. */
  onSnooze: () => void;
  onOpen?: () => void;
}

const THRESHOLD = 88;

/** Mail list row. Drag right to archive, left to snooze. Both actions are also buttons for keyboard use. */
export const SwipeMailRow = React.forwardRef<HTMLDivElement, SwipeMailRowProps>(
  ({ sender, subject, preview, time, unread, onArchive, onSnooze, onOpen, className, label, ...props }, ref) => {
    const x = useMotionValue(0);
    const archiveOpacity = useTransform(x, [0, THRESHOLD], [0.4, 1]);
    const snoozeOpacity = useTransform(x, [-THRESHOLD, 0], [1, 0.4]);
    return (
      <div ref={ref} role="group" aria-label={label ?? `${sender}: ${subject}`} className={cn("relative box-border w-full max-w-md overflow-hidden rounded-xl bg-muted", className)} {...props}>
        <motion.button type="button" aria-label="Archive" onClick={onArchive} style={{ opacity: archiveOpacity }} className="absolute inset-y-0 left-0 w-24 appearance-none border-0 bg-success p-0 text-xs font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">Archive</motion.button>
        <motion.button type="button" aria-label="Snooze" onClick={onSnooze} style={{ opacity: snoozeOpacity }} className="absolute inset-y-0 right-0 w-24 appearance-none border-0 bg-warning p-0 text-xs font-semibold text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">Snooze</motion.button>
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.6}
          dragSnapToOrigin
          style={{ x }}
          onDragEnd={(_, info) => {
            if (info.offset.x > THRESHOLD) onArchive();
            else if (info.offset.x < -THRESHOLD) onSnooze();
          }}
          transition={springSnappy}
          className="relative box-border flex cursor-grab gap-3 bg-card px-4 py-3 active:cursor-grabbing"
        >
          <span aria-hidden="true" className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", unread ? "bg-primary" : "bg-transparent")} />
          <button type="button" onClick={onOpen} className="grid min-w-0 flex-1 appearance-none gap-0.5 border-0 bg-transparent p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="flex items-baseline justify-between gap-2">
              <span className={cn("truncate text-sm text-foreground", unread ? "font-semibold" : "font-medium")}>{sender}{unread && <span className="sr-only"> (unread)</span>}</span>
              <span className="shrink-0 text-[11px] text-muted-foreground">{time}</span>
            </span>
            <span className="truncate text-sm text-foreground">{subject}</span>
            {preview && <span className="truncate text-xs text-muted-foreground">{preview}</span>}
          </button>
        </motion.div>
      </div>
    );
  },
);
SwipeMailRow.displayName = "SwipeMailRow";
