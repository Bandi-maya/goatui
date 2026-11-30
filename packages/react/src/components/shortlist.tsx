"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowDownIcon, ArrowUpIcon } from "../lib/icons";
import { motion, useReducedMotion } from "framer-motion";

export interface ShortlistProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items?: string[];
  title?: string;
  subtitle?: string;
  onChange?: (items: string[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_ITEMS = ["Lisbon", "Kyoto", "Oaxaca", "Tbilisi", "Hanoi"];

const Shortlist = React.forwardRef<HTMLDivElement, ShortlistProps>(
  ({ className, items = DEFAULT_ITEMS, title = "Shortlist", subtitle = "Rank", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [list, setList] = React.useState(items);

    const move = (i: number, delta: number) => {
      const j = i + delta;
      if (j < 0 || j >= list.length) return;
      const next = [...list];
      [next[i], next[j]] = [next[j], next[i]];
      setList(next);
      onChange?.(next);
    };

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
        <div className="border-b-2 border-foreground pb-2">
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
        </div>

        <ul className="divide-y divide-dashed divide-border">
          {list.map((name, i) => (
            <motion.li
              key={name}
              layout={!reduceMotion}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="flex items-center gap-3 py-2"
            >
              <span className={cn("w-4 shrink-0 font-serif text-lg tabular-nums", i === 0 ? "text-foreground" : "text-muted-foreground")}>{i + 1}</span>
              <span className="min-w-0 flex-1 truncate font-serif text-base text-foreground">{name}</span>
              <div className="flex shrink-0 gap-1">
                {[-1, 1].map((delta) => (
                  <motion.button
                    key={delta}
                    type="button"
                    aria-label={`Move ${name} ${delta < 0 ? "up" : "down"}`}
                    disabled={i + delta < 0 || i + delta >= list.length}
                    whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                    transition={{ duration: 0.15, ease: EASE_OUT }}
                    onClick={() => move(i, delta)}
                    className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted-foreground outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
                  >
                    {delta < 0 ? (
                      <ArrowUpIcon className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowDownIcon className="h-3.5 w-3.5" />
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    );
  }
);
Shortlist.displayName = "Shortlist";

export { Shortlist };
export default Shortlist;
