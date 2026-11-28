"use client";

import * as React from "react";
import { clsx } from "clsx";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export interface TicketBoardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  serving?: number;
  last?: number;
  title?: string;
  subtitle?: string;
  onChange?: (state: { serving: number; mine: number | null }) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const TicketBoard = React.forwardRef<HTMLDivElement, TicketBoardProps>(
  ({ className, serving: s0 = 41, last: l0 = 44, title = "Counter", subtitle = "Now serving", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [serving, setServing] = React.useState(s0);
    const [last, setLast] = React.useState(l0);
    const [mine, setMine] = React.useState<number | null>(null);

    const waiting = Array.from({ length: Math.max(0, last - serving) }, (_, i) => serving + 1 + i);
    const ahead = mine === null ? null : Math.max(0, mine - serving - 1);

    const next = () => {
      if (serving >= last) return;
      const n = serving + 1;
      setServing(n);
      onChange?.({ serving: n, mine });
    };
    const take = () => {
      const n = last + 1;
      setLast(n);
      setMine(n);
      onChange?.({ serving, mine: n });
    };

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
        <div className="border-b-2 border-foreground pb-2">
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
        </div>

        <div className="flex h-16 items-center border-b border-dashed border-border">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={serving}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="font-serif text-5xl leading-none tabular-nums text-foreground"
            >
              {serving}
            </motion.span>
          </AnimatePresence>
        </div>

        <ul className="divide-y divide-dashed divide-border">
          {waiting.slice(0, 3).map((n) => (
            <li key={n} className="flex items-center justify-between py-2">
              <span className="font-serif text-base tabular-nums text-foreground">{n}</span>
              <span className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{n === mine ? "You" : "Waiting"}</span>
            </li>
          ))}
          {waiting.length === 0 && <li className="py-2 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">No one waiting</li>}
        </ul>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-2 border-t border-border pt-2">
          <p className="min-w-0 basis-full truncate text-[10px] sm:basis-auto uppercase tracking-[0.12em] text-muted-foreground">
            {mine === null ? `${waiting.length} waiting` : ahead === 0 && serving < mine ? "You are next" : serving >= mine ? "Your turn" : `${ahead} ahead`}
          </p>
          <div className="flex shrink-0 gap-1">
            <button
              type="button"
              onClick={take}
              className="h-7 w-16 rounded-md border border-border text-[10px] uppercase tracking-[0.12em] text-muted-foreground outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              Take
            </button>
            <button
              type="button"
              onClick={next}
              disabled={serving >= last}
              className="h-7 w-16 rounded-md border border-foreground bg-foreground text-[10px] uppercase tracking-[0.12em] text-background outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    );
  }
);
TicketBoard.displayName = "TicketBoard";

export { TicketBoard };
export default TicketBoard;
