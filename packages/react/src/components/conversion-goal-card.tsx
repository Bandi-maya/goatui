"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, useCountUp, type LoaderBaseProps } from "../lib/loader-utils";

export interface ConversionGoalCardProps extends Omit<LoaderBaseProps, "children" | "title"> {
  title: string;
  current: number;
  goal: number;
  /** Unit text, such as "signups". */
  unit?: string;
  /** Days left in the goal window. */
  daysLeft?: number;
}

/** Goal card: count toward target, percent complete and the daily rate needed to finish. */
export const ConversionGoalCard = React.forwardRef<HTMLDivElement, ConversionGoalCardProps>(({ title, current, goal, unit = "conversions", daysLeft, className, label, ...props }, ref) => {
  const shown = useCountUp(current, 0.9);
  const pct = goal > 0 ? Math.min(100, (current / goal) * 100) : 0;
  const need = daysLeft && daysLeft > 0 ? Math.max(0, Math.ceil((goal - current) / daysLeft)) : null;
  const done = current >= goal;
  return (
    <article ref={ref} aria-label={label ?? `${title}: ${current} of ${goal} ${unit}`} className={cn("box-border grid w-full max-w-xs gap-3 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <h3 className="m-0 text-sm font-semibold text-foreground">{title}</h3>
      <p className="m-0 flex items-baseline gap-1.5"><span aria-hidden="true" className="text-2xl font-semibold tabular-nums text-foreground">{shown.toLocaleString("en-US")}</span><span className="text-xs text-muted-foreground">of {goal.toLocaleString("en-US")} {unit}</span></p>
      <span className="relative h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true"><motion.span className={cn("absolute inset-y-0 left-0 w-full origin-left rounded-full", done ? "bg-success" : "bg-primary")} initial={{ scaleX: 0 }} animate={{ scaleX: pct / 100 }} transition={springSoft} /></span>
      <p className="m-0 text-xs text-muted-foreground">{done ? "Goal reached" : `${Math.round(pct)}% complete`}{!done && need !== null ? `, ${need}/day needed` : ""}</p>
    </article>
  );
});
ConversionGoalCard.displayName = "ConversionGoalCard";
