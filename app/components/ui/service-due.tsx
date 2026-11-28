"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface ServiceItem {
  id: string;
  label: string;
  /** Distance driven since last service. */
  used: number;
  /** Service interval. */
  every: number;
}

export interface ServiceDueProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items?: ServiceItem[];
  unit?: string;
  title?: string;
  subtitle?: string;
  onChange?: (id: string) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_ITEMS: ServiceItem[] = [
  { id: "oil", label: "Oil", used: 9200, every: 10000 },
  { id: "tyres", label: "Tyres", used: 21000, every: 40000 },
  { id: "brakes", label: "Brakes", used: 26000, every: 30000 },
  { id: "belt", label: "Belt", used: 12000, every: 60000 },
];

const ServiceDue = React.forwardRef<HTMLDivElement, ServiceDueProps>(
  ({ className, items = DEFAULT_ITEMS, unit = "km", title = "Service", subtitle = "Civic", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [reset, setReset] = React.useState<string[]>([]);
    const used = (i: ServiceItem) => (reset.includes(i.id) ? 0 : i.used);
    const soon = items.filter((i) => used(i) / i.every >= 0.85).length;

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 truncate text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
          </div>
          <span className={clsx("shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums", soon ? "text-primary" : "text-muted-foreground")}>
            {soon} due
          </span>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {items.map((i) => {
            const u = used(i);
            const pct = Math.min(100, (u / i.every) * 100);
            const left = Math.max(0, i.every - u);
            const due = pct >= 85;
            return (
              <li key={i.id} className="flex items-center gap-2 py-2.5">
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="min-w-0 truncate font-serif text-base leading-tight text-foreground">{i.label}</span>
                    <span className="shrink-0 text-[10px] uppercase tracking-[0.12em] tabular-nums text-muted-foreground">
                      {(left / 1000).toFixed(1)}k {unit}
                    </span>
                  </div>
                  <span className="mt-1.5 block h-0.5 w-full bg-border">
                    <motion.span
                      className={clsx("block h-full", due ? "bg-primary" : "bg-foreground")}
                      initial={false}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_OUT }}
                    />
                  </span>
                </div>
                <motion.button
                  type="button"
                  aria-label={`Mark ${i.label} serviced`}
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  onClick={() => {
                    setReset((r) => (r.includes(i.id) ? r : [...r, i.id]));
                    onChange?.(i.id);
                  }}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <HugeiconsIcon icon={Tick01Icon} size={14} />
                </motion.button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
ServiceDue.displayName = "ServiceDue";

export { ServiceDue };
export default ServiceDue;
