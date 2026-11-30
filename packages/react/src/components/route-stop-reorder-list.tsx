"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronDownIcon, ChevronUpIcon, MapPinIcon } from "../lib/icons";

export interface RouteStop {
  id: string;
  label: string;
  address: string;
  etaLabel: string;
}

export interface RouteStopReorderListProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "onChange" | "onSelect"> {
  stops?: RouteStop[];
  onReorder?: (orderedIds: string[]) => void;
  onOpenStop?: (id: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_STOPS: RouteStop[] = [
  { id: "s1", label: "Depot", address: "Uppal Industrial Area", etaLabel: "Start 9:00 AM" },
  { id: "s2", label: "Stop 1", address: "Habsiguda Main Rd", etaLabel: "ETA 9:40 AM" },
  { id: "s3", label: "Stop 2", address: "Tarnaka X Roads", etaLabel: "ETA 10:15 AM" },
  { id: "s4", label: "Stop 3", address: "Vidyanagar Depot Gate", etaLabel: "ETA 11:00 AM" },
];

const RouteStopReorderList = React.forwardRef<HTMLOListElement, RouteStopReorderListProps>(
  ({ stops = DEFAULT_STOPS, onReorder, onOpenStop, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [order, setOrder] = React.useState<string[]>(() => stops.map((s) => s.id));
    const byId = React.useMemo(() => new Map(stops.map((s) => [s.id, s])), [stops]);

    const move = (id: string, dir: -1 | 1) => {
      setOrder((prev) => {
        const i = prev.indexOf(id);
        const j = i + dir;
        if (i < 0 || j < 0 || j >= prev.length) return prev;
        const next = [...prev];
        [next[i], next[j]] = [next[j], next[i]];
        onReorder?.(next);
        return next;
      });
    };

    return (
      <ol ref={ref} aria-label="Route stops" className={cn("w-full max-w-md rounded-2xl border border-border bg-card p-2 shadow-sm", className)} {...props}>
        {order.map((id, i) => {
          const s = byId.get(id);
          if (!s) return null;
          return (
            <motion.li
              key={id}
              layout={!reduce}
              transition={reduce ? { duration: 0 } : SPRING}
              className="flex items-center gap-2 rounded-xl px-2 py-2"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-[11px] font-bold tabular-nums">{i + 1}</span>
              <MapPinIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
              <button type="button" onClick={() => onOpenStop?.(id)} className="min-w-0 flex-1 text-left">
                <span className="block truncate text-sm font-medium">{s.label} - {s.address}</span>
                <span className="text-[11px] tabular-nums text-muted-foreground">{s.etaLabel}</span>
              </button>
              <span className="flex shrink-0 flex-col">
                <button type="button" aria-label={`Move ${s.label} up`} disabled={i === 0} onClick={() => move(id, -1)} className="rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30">
                  <ChevronUpIcon className="h-3.5 w-3.5" />
                </button>
                <button type="button" aria-label={`Move ${s.label} down`} disabled={i === order.length - 1} onClick={() => move(id, 1)} className="rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30">
                  <ChevronDownIcon className="h-3.5 w-3.5" />
                </button>
              </span>
            </motion.li>
          );
        })}
      </ol>
    );
  }
);
RouteStopReorderList.displayName = "RouteStopReorderList";

export { RouteStopReorderList };
