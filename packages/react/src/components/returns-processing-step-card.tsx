"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon, PackageIcon, RotateCcwIcon } from "../lib/icons";
import { Button } from "./button";

export type ReturnDecision = "restock" | "refurbish" | "scrap";

export interface ReturnsProcessingStepCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onSubmit"> {
  rmaCode?: string;
  itemLabel?: string;
  reasonLabel?: string;
  onDecide?: (decision: ReturnDecision) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DECISIONS: { id: ReturnDecision; label: string; detail: string }[] = [
  { id: "restock", label: "Restock", detail: "Back to sellable inventory" },
  { id: "refurbish", label: "Refurbish", detail: "Send to the repair bench" },
  { id: "scrap", label: "Scrap", detail: "Write off and recycle" },
];

const ReturnsProcessingStepCard = React.forwardRef<HTMLDivElement, ReturnsProcessingStepCardProps>(
  ({ rmaCode = "RMA-2291", itemLabel = "Wireless mouse, graphite", reasonLabel = "Customer report: scroll wheel faulty", onDecide, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [decided, setDecided] = React.useState<ReturnDecision | null>(null);

    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <RotateCcwIcon className="h-4.5 w-4.5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold tracking-tight">Inspect return {rmaCode}</p>
            <p className="truncate text-xs text-muted-foreground">{itemLabel}</p>
          </div>
        </div>
        <p className="mt-3 rounded-xl bg-muted/50 px-3 py-2 text-xs text-muted-foreground">{reasonLabel}</p>

        <AnimatePresence mode="wait" initial={false}>
          {decided ? (
            <motion.div
              key="done"
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduce ? { duration: 0 } : SPRING}
              className="mt-3 flex items-center gap-2 rounded-xl bg-success/10 px-3 py-2.5 text-sm font-medium text-success"
            >
              <CheckIcon className="h-4 w-4" />
              Marked for {decided}
              <button type="button" onClick={() => setDecided(null)} className="ml-auto text-xs font-medium text-muted-foreground hover:text-foreground">Undo</button>
            </motion.div>
          ) : (
            <motion.div key="choices" exit={reduce ? undefined : { opacity: 0 }} className="mt-3 grid gap-1.5">
              {DECISIONS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => { setDecided(d.id); onDecide?.(d.id); }}
                  className="flex items-center gap-3 rounded-xl border border-border px-3 py-2 text-left transition-colors hover:border-primary/40 hover:bg-primary/[0.03]"
                >
                  <PackageIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">{d.label}</span>
                    <span className="block text-[11px] text-muted-foreground">{d.detail}</span>
                  </span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);
ReturnsProcessingStepCard.displayName = "ReturnsProcessingStepCard";

export { ReturnsProcessingStepCard };
