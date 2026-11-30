"use client";

import * as React from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoChartIcon, BentoImageIcon, BentoStarIcon, BentoUsersIcon } from "./bento-shared";

export interface BentoCountUpStat {
  icon?: React.ReactNode;
  label: string;
  value: number;
  suffix?: string;
  /** Delta chip text, e.g. "+18%". */
  delta?: string;
  decimals?: number;
}

export interface BentoCountUpProps extends React.ComponentPropsWithoutRef<"section"> {
  stats?: BentoCountUpStat[];
}

const DEFAULT_STATS: BentoCountUpStat[] = [
  { icon: <BentoChartIcon size={17} />, label: "Copies today", value: 12483, delta: "+18%" },
  { icon: <BentoImageIcon size={17} />, label: "Components", value: 605, delta: "+14" },
  { icon: <BentoStarIcon size={17} />, label: "Avg rating", value: 4.9, suffix: "/5", delta: "+0.2", decimals: 1 },
  { icon: <BentoUsersIcon size={17} />, label: "Builders", value: 12400, suffix: "+", delta: "+300" },
];

function CountUp({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }));
  React.useEffect(() => {
    if (!inView) return;
    if (reduce) {
      mv.set(to);
      return;
    }
    const controls = animate(mv, to, { type: "spring", stiffness: 55, damping: 16, mass: 1 });
    return () => controls.stop();
  }, [inView, reduce, mv, to]);
  return (
    <span ref={ref}>
      <motion.span className="tabular-nums">{text}</motion.span>
      {suffix}
    </span>
  );
}

/** Stats bento whose numbers count up with a spring when scrolled into view. */
const BentoCountUp = React.forwardRef<HTMLElement, BentoCountUpProps>(
  ({ stats = DEFAULT_STATS, className, ...props }, ref) => (
    <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Live stats bento" {...props}>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className={cn(BENTO_TILE, "flex flex-col gap-2 p-4")}>
            <div className="flex items-center justify-between">
              {s.icon && <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">{s.icon}</span>}
              {s.delta && <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">{s.delta}</span>}
            </div>
            <p className="text-2xl font-black tracking-tight text-foreground">
              <CountUp to={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
            </p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
);
BentoCountUp.displayName = "BentoCountUp";

export { BentoCountUp };
