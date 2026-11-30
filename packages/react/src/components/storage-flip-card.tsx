"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface StorageRow {
  label: string;
  amount: string;
}

export interface StorageFlipCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  /** 0..100 used percentage. */
  percent?: number;
  summary?: string;
  rows?: StorageRow[];
  flipHint?: string;
}

const DEFAULT_ROWS: StorageRow[] = [
  { label: "Photos", amount: "41.8 GB" },
  { label: "Project files", amount: "22.1 GB" },
  { label: "Backups", amount: "9.6 GB" },
  { label: "Other", amount: "3.1 GB" },
];

/** Migration of gallery DataDisplayFamily.StatV19. Ring stat card that flips to a breakdown. */
export const StorageFlipCard = React.forwardRef<HTMLDivElement, StorageFlipCardProps>(function StorageFlipCard(
  { className, label = "Storage", percent = 78, summary = "76.6 of 98 GB used", rows = DEFAULT_ROWS, flipHint = "Click to see the breakdown", ...props }, ref
) {
  const reduce = useReducedMotion();
  const [flip, setFlip] = React.useState(false);
  const R = 36;
  const C = 2 * Math.PI * R;

  return (
    <div ref={ref} className={cn("w-full max-w-xs [perspective:800px]", className)} {...props}>
      <button
        type="button"
        onClick={() => setFlip((f) => !f)}
        aria-pressed={flip}
        aria-label={`Flip the ${label} card`}
        className={cn("block w-full rounded-2xl", FOCUS_RING)}
      >
        <motion.div
          initial={false}
          animate={{ rotateY: flip ? 180 : 0 }}
          transition={{ duration: reduce ? 0 : 0.5, ease: [0.32, 0.72, 0, 1] }}
          className="relative w-full [transform-style:preserve-3d]"
        >
          <div className="flex flex-col items-center gap-1 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm [backface-visibility:hidden]">
            <span className="self-start text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
            <svg viewBox="0 0 90 90" width="104" height="104" aria-hidden>
              <circle cx="45" cy="45" r={R} fill="none" strokeWidth="8" className="stroke-muted" />
              <motion.circle
                cx="45" cy="45" r={R} fill="none" strokeWidth="8" strokeLinecap="round"
                strokeDasharray={C}
                initial={reduce ? undefined : { strokeDashoffset: C }}
                animate={{ strokeDashoffset: C * (1 - percent / 100) }}
                transition={{ duration: reduce ? 0 : 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                transform="rotate(-90 45 45)"
                className="stroke-primary"
              />
              <text x="45" y="50" textAnchor="middle" className="fill-foreground text-lg font-black tabular-nums">{percent}%</text>
            </svg>
            <strong className="text-sm text-foreground">{summary}</strong>
            <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{flipHint}</span>
          </div>
          <div className="absolute inset-0 flex flex-col gap-1 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{label} breakdown</span>
            <ul className="mt-1 flex-1 divide-y divide-border">
              {rows.map((r) => (
                <li key={r.label} className="flex items-center justify-between py-1.5 text-sm">
                  <span className="text-foreground">{r.label}</span>
                  <span className="font-semibold tabular-nums text-muted-foreground">{r.amount}</span>
                </li>
              ))}
            </ul>
            <span className="text-[10px] uppercase tracking-wide text-muted-foreground">Click to flip back</span>
          </div>
        </motion.div>
      </button>
    </div>
  );
});
