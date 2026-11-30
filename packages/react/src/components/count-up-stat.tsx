"use client";

import * as React from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface CountUpStatItem {
  to: number;
  suffix?: string;
  label: string;
}

export interface CountUpStatProps extends React.ComponentPropsWithoutRef<"div"> {
  stats?: CountUpStatItem[];
  /** Count duration in seconds. Default 1.6. */
  duration?: number;
}

function CountUp({ to, suffix = "", duration }: { to: number; suffix?: string; duration: number }) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const rm = useReducedMotion();
  const [val, setVal] = React.useState(0);
  React.useEffect(() => {
    if (!inView) return;
    if (rm) {
      setVal(to);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, rm, duration]);
  return (
    <span ref={ref} className="text-2xl font-bold tabular-nums text-foreground">
      {val.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/** Numbers count up when they enter view; static under reduced motion. */
const CountUpStat = React.forwardRef<HTMLDivElement, CountUpStatProps>(
  (
    {
      stats = [
        { to: 692, label: "Components" },
        { to: 38, suffix: "k", label: "Copies" },
        { to: 99, suffix: "%", label: "Satisfaction" },
      ],
      duration = 1.6,
      className,
      ...props
    },
    ref
  ) => (
    <div ref={ref} className={cn("flex w-full gap-2", className)} {...props}>
      {stats.map((s) => (
        <div key={s.label} className="flex flex-1 flex-col items-center gap-1 rounded-md border border-border bg-card p-4 text-center shadow-sm">
          <CountUp to={s.to} suffix={s.suffix} duration={duration} />
          <span className="text-[11px] font-medium text-muted-foreground">{s.label}</span>
        </div>
      ))}
    </div>
  )
);
CountUpStat.displayName = "CountUpStat";

export { CountUpStat };
