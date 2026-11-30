"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BarcodeIcon, CheckIcon, XIcon } from "../lib/icons";

export interface BarcodeScanResultRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  code?: string;
  matched?: boolean;
  itemLabel?: string;
  binLabel?: string;
  timeLabel?: string;
  onConfirm?: () => void;
  onRescan?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const BarcodeScanResultRow = React.forwardRef<HTMLDivElement, BarcodeScanResultRowProps>(
  ({
    code = "8901234500021",
    matched = true,
    itemLabel = "M8 hex bolts, box of 100",
    binLabel = "Bin A-04-12",
    timeLabel = "just now",
    onConfirm,
    onRescan,
    className,
    ...props
  }, ref) => {
    const reduce = useReducedMotion();
    const [done, setDone] = React.useState(false);

    return (
      <motion.div
        ref={ref}
        initial={reduce ? false : { opacity: 0, y: 8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={reduce ? { duration: 0 } : SPRING}
        className={cn("flex w-full max-w-md items-center gap-3 rounded-2xl border bg-card px-4 py-3 shadow-sm", matched ? "border-success/40" : "border-destructive/40", className)}
        {...props}
      >
        <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", matched ? "bg-success/15 text-success" : "bg-destructive/10 text-destructive")}>
          <BarcodeIcon className="h-4.5 w-4.5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs tabular-nums text-muted-foreground">{code}</p>
          {matched ? (
            <p className="truncate text-sm font-medium">{itemLabel} <span className="font-normal text-muted-foreground">- {binLabel}</span></p>
          ) : (
            <p className="text-sm font-medium text-destructive">No item matches this code</p>
          )}
          <p className="text-[11px] text-muted-foreground">{timeLabel}</p>
        </div>
        {matched ? (
          done ? (
            <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-success">
              <CheckIcon className="h-4 w-4" /> Counted
            </span>
          ) : (
            <button
              type="button"
              onClick={() => { setDone(true); onConfirm?.(); }}
              className="shrink-0 rounded-lg bg-success px-2.5 py-1.5 text-xs font-semibold text-card"
            >
              Confirm
            </button>
          )
        ) : (
          <button
            type="button"
            onClick={onRescan}
            className="flex shrink-0 items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-semibold hover:bg-muted"
          >
            <XIcon className="h-3.5 w-3.5" /> Rescan
          </button>
        )}
      </motion.div>
    );
  }
);
BarcodeScanResultRow.displayName = "BarcodeScanResultRow";

export { BarcodeScanResultRow };
