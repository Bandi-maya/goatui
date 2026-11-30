"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoChartIcon } from "./bento-shared";

export interface LiveCellsBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  /** Number of cells. Default 24. */
  cellCount?: number;
  /** Pulse interval in ms. Default 450. */
  interval?: number;
  title?: string;
  text?: string;
  icon?: React.ReactNode;
  statusText?: string;
}

/** Live-cells bento: a status board whose cells light one at a time in sequence. */
const LiveCellsBento = React.forwardRef<HTMLElement, LiveCellsBentoProps>(
  (
    {
      cellCount = 24,
      interval = 450,
      title = "Always on",
      text = "Uptime across every region, pulsing live. The board below is the last few seconds of traffic, one cell at a time.",
      icon = <BentoChartIcon size={16} />,
      statusText = "All systems normal",
      className,
      ...props
    },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [pulse, setPulse] = React.useState(0);
    React.useEffect(() => {
      if (reduce) return;
      const id = setInterval(() => setPulse((p) => (p + 1) % cellCount), interval);
      return () => clearInterval(id);
    }, [reduce, cellCount, interval]);
    const heat = (i: number) => {
      const d = (pulse - i + cellCount) % cellCount;
      if (d === 0) return "bg-primary/70";
      if (d === 1) return "bg-primary/40";
      if (d === 2) return "bg-primary/20";
      if (d === 3) return "bg-primary/10";
      return "bg-muted";
    };
    return (
      <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Live cells bento" {...props}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className={cn(BENTO_TILE, "flex flex-col justify-center gap-2 p-5")}>
            {icon && <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">{icon}</span>}
            <h3 className="text-sm font-bold text-foreground">{title}</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">{text}</p>
            <div className="mt-1 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span className="text-[11px] font-semibold text-foreground">{statusText}</span>
            </div>
          </div>
          <div className={cn(BENTO_TILE, "p-4")} aria-hidden>
            <div className="grid grid-cols-6 gap-1.5">
              {Array.from({ length: cellCount }, (_, i) => (
                <span key={i} className={cn("h-7 rounded-[4px] transition-colors duration-300 sm:h-8", heat(i))} />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }
);
LiveCellsBento.displayName = "LiveCellsBento";

export { LiveCellsBento };
