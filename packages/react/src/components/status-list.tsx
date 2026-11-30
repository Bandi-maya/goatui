"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export type ServiceStatus = "operational" | "degraded" | "outage";

export interface StatusListItem {
  name: string;
  status: ServiceStatus;
  detail?: string;
}

export interface StatusListProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Heading. */
  title: string;
  /** Services. */
  items: StatusListItem[];
  /** Right side note, e.g. "checked just now". */
  note?: string;
}

const DOT: Record<ServiceStatus, string> = { operational: "bg-success", degraded: "bg-warning", outage: "bg-destructive" };
const WORD: Record<ServiceStatus, string> = { operational: "Operational", degraded: "Degraded", outage: "Outage" };

/** System status list with pulsing dots for services that need attention. */
export const StatusList = React.forwardRef<HTMLDivElement, StatusListProps>(
  ({ title, items, note, className, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div ref={ref} className={cn("w-72 rounded-2xl border border-border bg-card p-4 text-foreground", className)} {...props}>
        <header className="mb-2 flex items-baseline justify-between">
          <h3 className="m-0 text-sm font-semibold">{title}</h3>
          {note && <span className="text-[11px] text-muted-foreground">{note}</span>}
        </header>
        <ul className="m-0 list-none p-0 grid divide-y divide-border">
          {items.map((s, i) => (
            <motion.li key={s.name} className="flex items-center gap-3 py-2.5" initial={rm ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springSoft, delay: rm ? 0 : i * 0.07 }}>
              <span className="relative grid size-2.5 place-items-center" aria-hidden="true">
                {s.status !== "operational" && <span className={cn("absolute inset-0 animate-[goat-sonar_1.8s_ease-out_infinite] rounded-full motion-reduce:hidden", DOT[s.status])} />}
                <span className={cn("size-2.5 rounded-full", DOT[s.status])} />
              </span>
              <span className="flex-1 text-sm font-medium">{s.name}</span>
              <span className="text-right text-xs text-muted-foreground">
                {WORD[s.status]}
                {s.detail && <span className="block text-[10px] tabular-nums">{s.detail}</span>}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    );
  }
);
StatusList.displayName = "StatusList";
