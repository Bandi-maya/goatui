"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface TearOffTicketProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Small caps line, e.g. "ADMIT ONE". */
  eyebrow?: string;
  /** Ticket title. */
  title: string;
  /** Detail line, e.g. a seat. */
  detail?: string;
  /** Number printed on the stub. */
  stubNumber: string;
  /** Whether the stub is torn off. */
  torn: boolean;
  /** Called when the tear button is pressed. */
  onTornChange?: (torn: boolean) => void;
  /** Label shown once redeemed. */
  redeemedLabel?: string;
}

/** Ticket with a stub that tears off when redeemed. */
export const TearOffTicket = React.forwardRef<HTMLDivElement, TearOffTicketProps>(
  ({ eyebrow = "ADMIT ONE", title, detail, stubNumber, torn, onTornChange, redeemedLabel = "Redeemed", className, ...props }, ref) => (
    <div ref={ref} className={cn("inline-grid justify-items-center gap-3", className)} {...props}>
      <div className="relative flex h-20 w-64 overflow-visible rounded-lg border border-border bg-card text-foreground">
        <div className="grid flex-1 content-center gap-0.5 px-4">
          <small className="text-[10px] font-bold tracking-widest text-muted-foreground">{eyebrow}</small>
          <strong className="text-sm font-semibold">{title}</strong>
          {detail && <span className="text-xs tabular-nums text-muted-foreground">{detail}</span>}
        </div>
        <motion.div
          className="grid w-16 place-content-center justify-items-center border-l border-dashed border-border bg-secondary text-secondary-foreground"
          initial={false}
          animate={torn ? { x: 28, y: 36, rotate: 14, opacity: 0 } : { x: 0, y: 0, rotate: 0, opacity: 1 }}
          transition={torn ? { ...springSoft, opacity: { duration: 0.5, delay: 0.15 } } : springSoft}
        >
          <span className="text-[10px] text-muted-foreground">No.</span>
          <b className="text-sm tabular-nums">{stubNumber}</b>
        </motion.div>
        <AnimatePresence>
          {torn && (
            <motion.span
              role="status"
              className="absolute right-2 top-1/2 inline-flex -translate-y-1/2 items-center gap-1 rounded-full bg-success/15 px-2 py-1 text-xs font-semibold text-success"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={springSoft}
            >
              <CheckIcon width={12} height={12} /> {redeemedLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <button
        type="button"
        className="h-8 appearance-none rounded-md border border-border bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={() => onTornChange?.(!torn)}
      >
        {torn ? "Reissue" : "Tear stub"}
      </button>
    </div>
  )
);
TearOffTicket.displayName = "TearOffTicket";
