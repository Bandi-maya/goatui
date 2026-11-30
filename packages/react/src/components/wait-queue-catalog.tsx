"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MinusIcon, PlusIcon } from "../lib/icons";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export interface QueueEntryCatalog {
  id: string | number;
  name: string;
  party: number;
}

export interface WaitQueuePropsCatalog extends React.HTMLAttributes<HTMLDivElement> {
  entries?: QueueEntryCatalog[];
  title?: string;
  /** Minutes of wait per party ahead. */
  minutesPerParty?: number;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_ENTRIES: QueueEntryCatalog[] = [
  { id: 1, name: "Okafor", party: 2 },
  { id: 2, name: "Lindqvist", party: 4 },
  { id: 3, name: "Reyes", party: 2 },
];

const YOU: QueueEntryCatalog = { id: "you", name: "You", party: 2 };

const WaitQueueCatalog = React.forwardRef<HTMLDivElement, WaitQueuePropsCatalog>(
  ({ className, entries = DEFAULT_ENTRIES, title = "Waitlist", minutesPerParty = 8, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [joined, setJoined] = React.useState(false);
    const list = joined ? [...entries, YOU] : entries;
    const myIdx = list.findIndex((e) => e.id === "you");

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="whitespace-nowrap font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">
            {list.length} waiting
          </p>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          <AnimatePresence initial={false}>
            {list.map((e, i) => {
              const me = e.id === "you";
              return (
                <motion.li
                  key={e.id}
                  layout={reduceMotion ? false : "position"}
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className="flex items-center gap-3 py-2.5"
                >
                  <span className={cn("w-5 shrink-0 font-serif text-xl sm:text-2xl leading-none tabular-nums", me ? "text-primary" : "text-foreground")}>
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className={cn("truncate text-xs sm:text-sm leading-snug text-foreground", me ? "font-bold" : "font-semibold")}>{e.name}</p>
                    <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                      For {e.party}
                    </p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">
                    {i === 0 ? "Next" : `~${i * minutesPerParty} min`}
                  </span>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>

        <motion.button
          type="button"
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          onClick={() => setJoined((v) => !v)}
          aria-pressed={joined}
          className={cn(
            "mt-2 flex w-full items-center justify-center gap-2 rounded-md border px-3 py-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] outline-none transition-colors duration-150",
            "focus-visible:ring-2 focus-visible:ring-ring",
            joined
              ? "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              : "border-foreground bg-foreground text-background"
          )}
        >
          {joined ? (
            <MinusIcon className="h-3.5 w-3.5" strokeWidth={2} />
          ) : (
            <PlusIcon className="h-3.5 w-3.5" strokeWidth={2} />
          )}
          {joined ? `Leave (spot ${myIdx + 1})` : "Join the line"}
        </motion.button>
      </div>
    );
  }
);
WaitQueueCatalog.displayName = "WaitQueueCatalog";

export { WaitQueueCatalog };
export default WaitQueueCatalog;
