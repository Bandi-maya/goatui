"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { QrCodeBlock } from "../lib/qr";
import { useTilt } from "../lib/tilt";
import { cn } from "../lib/utils";

export interface MembershipCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  club: string;
  tier?: string;
  memberName: string;
  since?: string;
  memberNumber?: string;
  /** Seed for the check-in code pattern. Defaults to memberNumber. */
  codeSeed?: string | number;
  flipped?: boolean;
  defaultFlipped?: boolean;
  onFlippedChange?: (flipped: boolean) => void;
  flipLabel?: string;
  flipBackLabel?: string;
  scanHint?: string;
}

/** A membership card that flips over to a check-in code, with pointer tilt and glare. */
const MembershipCard = React.forwardRef<HTMLDivElement, MembershipCardProps>(
  (
    {
      club,
      tier,
      memberName,
      since,
      memberNumber,
      codeSeed,
      flipped,
      defaultFlipped = false,
      onFlippedChange,
      flipLabel = "Check in",
      flipBackLabel = "Show card",
      scanHint = "Scan at the desk",
      className,
      ...props
    },
    ref
  ) => {
    const reduce = useReducedMotion();
    const tilt = useTilt(6, 1.01);
    const [inner, setInner] = React.useState(defaultFlipped);
    const isFlipped = flipped ?? inner;
    const toggle = () => {
      if (flipped === undefined) setInner(!isFlipped);
      onFlippedChange?.(!isFlipped);
    };
    return (
      <div ref={ref} className={cn("flex w-full max-w-sm flex-col items-center gap-3", className)} {...props}>
        <div className="relative" {...tilt.handlers}>
          <div style={tilt.tiltStyle} className="relative h-48 w-80 max-w-full [transform-style:preserve-3d]">
            <motion.div
              className="relative h-full w-full [transform-style:preserve-3d]"
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={reduce ? { duration: 0.15 } : { type: "spring", stiffness: 160, damping: 20 }}
            >
              <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-card p-4 shadow-md [backface-visibility:hidden]">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-foreground">{club}</span>
                  {tier && <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">{tier}</span>}
                </div>
                <div>
                  <span className="block text-base font-bold text-foreground">{memberName}</span>
                  <div className="mt-1 flex items-center justify-between text-[10px] text-muted-foreground">
                    {since && <span>{since}</span>}
                    {memberNumber && <span className="tabular-nums">{memberNumber}</span>}
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-card p-4 shadow-md [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <QrCodeBlock value={codeSeed ?? memberNumber ?? memberName} size={92} />
                <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{scanHint}</span>
              </div>
            </motion.div>
            <i aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-xl transition-opacity" style={tilt.glareStyle} />
          </div>
        </div>
        <button
          type="button"
          aria-pressed={isFlipped}
          onClick={toggle}
          className="flex h-11 items-center rounded-full border border-border bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {isFlipped ? flipBackLabel : flipLabel}
        </button>
      </div>
    );
  }
);
MembershipCard.displayName = "MembershipCard";

export { MembershipCard };
