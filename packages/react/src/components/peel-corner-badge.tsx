"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft } from "../lib/loader-utils";

export interface PeelCornerBadgeProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Small caps line, e.g. a plan name. */
  eyebrow: string;
  /** Main value, e.g. "$24". */
  price: string;
  /** Suffix after the price, e.g. "/mo". */
  period?: string;
  /** Line under the price. */
  note?: string;
  /** Text on the folded corner. */
  corner?: string;
  /** Text revealed under the peeled corner. */
  reveal: string;
}

/** Card whose corner peels back on hover, focus or tap to reveal an offer. */
export const PeelCornerBadge = React.forwardRef<HTMLButtonElement, PeelCornerBadgeProps>(
  ({ eyebrow, price, period, note, corner = "NEW", reveal, className, ...props }, ref) => {
    const [peel, setPeel] = React.useState(false);
    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={peel}
        aria-label={`${eyebrow}, ${price}${period ?? ""}. ${reveal}. Press to peel the corner.`}
        className={cn("relative block h-32 w-52 appearance-none overflow-hidden rounded-xl border border-border bg-card p-0 text-left text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
        onPointerEnter={(e) => e.pointerType === "mouse" && setPeel(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setPeel(false)}
        onFocus={() => setPeel(true)}
        onBlur={() => setPeel(false)}
        onClick={() => setPeel((v) => !v)}
        {...props}
      >
        <span className="block p-4">
          <small className="block text-[10px] font-bold tracking-widest text-muted-foreground">{eyebrow}</small>
          <strong className="mt-1 block text-2xl font-bold tabular-nums">
            {price}
            {period && <em className="ml-0.5 text-xs font-medium not-italic text-muted-foreground">{period}</em>}
          </strong>
          {note && <span className="mt-1 block text-xs text-muted-foreground">{note}</span>}
        </span>
        <motion.span
          aria-hidden="true"
          className="absolute right-0 top-0 block origin-top-right bg-primary/15"
          style={{ width: 88, height: 88, clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
          initial={false}
          animate={{ scale: peel ? 1 : 0.36 }}
          transition={springSoft}
        >
          <span className="absolute right-1.5 top-2 text-sm font-bold tabular-nums text-primary">{reveal}</span>
        </motion.span>
        <motion.span
          aria-hidden="true"
          className="absolute right-0 top-0 block origin-top-right bg-muted shadow-sm"
          style={{ width: 88, height: 88, clipPath: "polygon(0 0, 0 100%, 100% 100%)" }}
          initial={false}
          animate={{ scale: peel ? 1 : 0.36 }}
          transition={springSoft}
        />
        <motion.span aria-hidden="true" className="absolute right-1 top-1 text-[9px] font-bold text-primary" initial={false} animate={{ opacity: peel ? 0 : 1 }}>
          {corner}
        </motion.span>
      </button>
    );
  }
);
PeelCornerBadge.displayName = "PeelCornerBadge";
