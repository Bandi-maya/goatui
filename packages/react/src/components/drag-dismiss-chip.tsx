"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";

export interface DragDismissChipProps extends React.ComponentPropsWithoutRef<"div"> {
  label?: string;
  restoreLabel?: string;
  onDismiss?: () => void;
  onRestore?: () => void;
}

/** Flick the chip down to dismiss it; a restore button brings it back. */
const DragDismissChip = React.forwardRef<HTMLDivElement, DragDismissChipProps>(
  ({ label = "Drag down to dismiss", restoreLabel = "Bring it back", onDismiss, onRestore, className, ...props }, ref) => {
    const [gone, setGone] = React.useState(false);
    const [key, setKey] = React.useState(0);
    return (
      <div ref={ref} className={cn("flex w-full items-center justify-center rounded-md border border-border bg-card p-6 shadow-sm", className)} {...props}>
        {gone ? (
          <button
            type="button"
            className="rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-muted active:scale-[0.97]"
            onClick={() => {
              setGone(false);
              setKey((k) => k + 1);
              onRestore?.();
            }}
          >
            {restoreLabel}
          </button>
        ) : (
          <motion.div
            key={key}
            className="cursor-grab rounded-full border border-border bg-muted px-4 py-2 text-xs font-semibold text-foreground active:cursor-grabbing"
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => {
              if (info.offset.y > 70 || info.velocity.y > 550) {
                setGone(true);
                onDismiss?.();
              }
            }}
            whileDrag={{ scale: 0.97 }}
          >
            {label}
          </motion.div>
        )}
      </div>
    );
  }
);
DragDismissChip.displayName = "DragDismissChip";

export { DragDismissChip };
