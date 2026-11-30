"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { EASE_OUT } from "../lib/date-shared";

export interface GaugeCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** 0..100. */
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  label?: string;
  /** Clicking the card advances the value by this step (mod 101). Set null to make it display-only. */
  stepOnClick?: number | null;
}

function arc(from: number, to: number, r: number) {
  const p = (a: number) => {
    const rad = ((a - 90) * Math.PI) / 180;
    return `${100 + Math.cos(rad) * r} ${100 + Math.sin(rad) * r}`;
  };
  return `M ${p(from)} A ${r} ${r} 0 0 1 ${p(to)}`;
}

/** Migration of gallery DataDisplayFamily.StatV18. Semicircle gauge with an eased needle. */
export const GaugeCard = React.forwardRef<HTMLDivElement, GaugeCardProps>(function GaugeCard(
  { className, value, defaultValue = 62, onChange, label = "System load", stepOnClick = 23, ...props }, ref
) {
  const reduce = useReducedMotion();
  const [inner, setInner] = React.useState(defaultValue);
  const val = value !== undefined ? value : inner;
  const angle = -90 + (val / 100) * 180;
  const interactive = stepOnClick !== null;

  const bump = () => {
    if (!interactive) return;
    const next = (val + (stepOnClick ?? 0)) % 101;
    if (value === undefined) setInner(next);
    onChange?.(next);
  };

  return (
    <div
      ref={ref}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={`${label} ${val} percent${interactive ? ". Activate to change." : ""}`}
      onClick={bump}
      onKeyDown={(e) => { if (interactive && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); bump(); } }}
      className={cn(
        "w-full max-w-xs rounded-2xl border border-border bg-card p-5 text-center text-card-foreground shadow-sm",
        interactive && "cursor-pointer",
        interactive && FOCUS_RING,
        className
      )}
      {...props}
    >
      <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
      <svg viewBox="0 0 200 118" className="mx-auto mt-2 w-full max-w-[230px]" aria-hidden>
        <path d={arc(-90, -12, 78)} fill="none" strokeWidth="12" strokeLinecap="round" className="stroke-success/60" />
        <path d={arc(-12, 38, 78)} fill="none" strokeWidth="12" strokeLinecap="round" className="stroke-warning/60" />
        <path d={arc(38, 90, 78)} fill="none" strokeWidth="12" strokeLinecap="round" className="stroke-destructive/60" />
        <motion.g
          initial={false}
          animate={{ rotate: angle }}
          transition={{ duration: reduce ? 0 : 0.5, ease: EASE_OUT }}
          style={{ transformOrigin: "100px 100px" }}
        >
          <line x1="100" y1="100" x2="100" y2="34" strokeWidth="3" strokeLinecap="round" className="stroke-foreground" />
        </motion.g>
        <circle cx="100" cy="100" r="6" className="fill-foreground" />
      </svg>
      <strong className="block text-2xl font-black tabular-nums text-foreground">{val}%</strong>
    </div>
  );
});
