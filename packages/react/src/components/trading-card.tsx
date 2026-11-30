"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTilt } from "../lib/tilt";
import { cn } from "../lib/utils";

export interface TradingCardStat {
  label: string;
  value: string | number;
}

export interface TradingCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  name: string;
  /** Small tag over the photo, e.g. "ROOKIE". */
  tag?: string;
  /** Header line, e.g. "Harbour City · #24". */
  series?: string;
  /** Large background number. */
  number?: string | number;
  stats?: readonly TradingCardStat[];
  /** Custom art for the photo area. */
  art?: React.ReactNode;
  binder?: boolean;
  defaultBinder?: boolean;
  onBinderChange?: (inBinder: boolean) => void;
  binderLabel?: string;
  binderActiveLabel?: string;
}

/** A collectible card with pointer tilt, foil glare and a deck that fans out behind on hover. */
const TradingCard = React.forwardRef<HTMLDivElement, TradingCardProps>(
  (
    {
      name,
      tag,
      series,
      number,
      stats = [],
      art,
      binder,
      defaultBinder = false,
      onBinderChange,
      binderLabel = "Add to binder",
      binderActiveLabel = "In binder",
      className,
      ...props
    },
    ref
  ) => {
    const reduce = useReducedMotion();
    const tilt = useTilt(13, 1.03);
    const [fan, setFan] = React.useState(false);
    const [inner, setInner] = React.useState(defaultBinder);
    const inBinder = binder ?? inner;
    const toggleBinder = () => {
      if (binder === undefined) setInner(!inBinder);
      onBinderChange?.(!inBinder);
    };
    return (
      <div ref={ref} className={cn("flex w-full max-w-xs flex-col items-center gap-3", className)} {...props}>
        <div
          className="relative"
          onPointerEnter={() => setFan(true)}
          onPointerLeave={() => setFan(false)}
        >
          {[2, 1].map((n) => (
            <motion.i
              key={n}
              aria-hidden="true"
              className="absolute inset-0 rounded-xl border border-border bg-muted shadow-sm"
              animate={reduce ? {} : { rotate: fan ? -6 * n : 0, x: fan ? -10 * n : 0, y: fan ? 4 * n : 0 }}
              transition={{ type: "spring", stiffness: 140, damping: 14 }}
            />
          ))}
          <div className="relative" {...tilt.handlers}>
            <div
              style={tilt.tiltStyle}
              className="relative w-64 overflow-hidden rounded-xl border border-border bg-card shadow-md"
            >
              <i aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 transition-opacity" style={tilt.glareStyle} />
              <header className="flex items-center justify-between px-3 pt-3 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                <span>{series}</span>
                {tag && <b className="rounded-full bg-primary/10 px-1.5 py-px text-primary">{tag}</b>}
              </header>
              <div className="relative mx-3 mt-2 flex h-44 items-center justify-center overflow-hidden rounded-lg bg-muted" aria-hidden="true">
                {number !== undefined && (
                  <i className="absolute select-none text-8xl font-black not-italic text-foreground/10">{number}</i>
                )}
                {art ?? (
                  <svg width="86" height="112" viewBox="0 0 86 112" className="relative">
                    <circle cx="43" cy="19" r="12" className="fill-primary/40" />
                    <path d="M43 32 C49 32 54 34 58 38 L73 46 C76 48 78 51 77 55 L72 72 C71 75 68 77 65 76 L60 74 L60 105 C60 108 58 110 55 110 L31 110 C28 110 26 108 26 105 L26 74 L21 76 C18 77 15 75 14 72 L9 55 C8 51 10 48 13 46 L28 38 C32 34 37 32 43 32 Z" className="fill-primary" />
                    <path d="M26 50 L60 50 L60 57 L26 57 Z" className="fill-primary-foreground/20" />
                    {number !== undefined && (
                      <text x="43" y="94" textAnchor="middle" fontWeight="800" fontSize="24" className="fill-primary-foreground font-mono">
                        {number}
                      </text>
                    )}
                  </svg>
                )}
              </div>
              <strong className="block px-3 pt-2 text-sm font-bold text-foreground">{name}</strong>
              {stats.length > 0 && (
                <div className="flex gap-3 px-3 pb-3 pt-1">
                  {stats.map((s) => (
                    <span key={s.label} className="text-[10px] font-semibold tabular-nums text-muted-foreground">
                      {s.label} <b className="text-foreground">{s.value}</b>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <button
          type="button"
          aria-pressed={inBinder}
          onClick={toggleBinder}
          className={cn(
            "flex h-11 items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            inBinder ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-foreground hover:bg-muted"
          )}
        >
          {inBinder && (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
          )}
          {inBinder ? binderActiveLabel : binderLabel}
        </button>
      </div>
    );
  }
);
TradingCard.displayName = "TradingCard";

export { TradingCard };
