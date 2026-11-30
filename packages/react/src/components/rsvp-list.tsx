"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, useReducedMotion } from "framer-motion";

export type RsvpState = "yes" | "maybe" | "no" | "none";

export interface Guest {
  id: string | number;
  name: string;
  state?: RsvpState;
}

export interface RsvpListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  guests?: Guest[];
  title?: string;
  subtitle?: string;
  onChange?: (guests: Guest[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const CYCLE: RsvpState[] = ["none", "yes", "maybe", "no"];
const LABEL: Record<RsvpState, string> = { none: "Ask", yes: "Yes", maybe: "Maybe", no: "No" };

const DEFAULT_GUESTS: Guest[] = [
  { id: 1, name: "Asha", state: "yes" },
  { id: 2, name: "Ben", state: "maybe" },
  { id: 3, name: "Chloe", state: "none" },
  { id: 4, name: "Dev", state: "no" },
];

const RsvpList = React.forwardRef<HTMLDivElement, RsvpListProps>(
  ({ className, guests = DEFAULT_GUESTS, title = "Dinner", subtitle = "Sat 5 Dec", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [list, setList] = React.useState(guests);

    const cycle = (id: Guest["id"]) => {
      const next = list.map((g) => {
        if (g.id !== id) return g;
        const cur = g.state ?? "none";
        return { ...g, state: CYCLE[(CYCLE.indexOf(cur) + 1) % CYCLE.length] };
      });
      setList(next);
      onChange?.(next);
    };

    const yes = list.filter((g) => g.state === "yes").length;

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
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
          </div>
          <span className="shrink-0 font-serif text-lg sm:text-xl leading-none tabular-nums text-foreground">
            {yes}
            <span className="ml-1 font-sans text-[10px] uppercase tracking-[0.14em] text-muted-foreground">coming</span>
          </span>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {list.map((g) => {
            const s = g.state ?? "none";
            return (
              <li key={g.id} className="flex items-center gap-2 py-2.5">
                <span className="min-w-0 flex-1 truncate font-serif text-base text-foreground">{g.name}</span>
                <motion.button
                  type="button"
                  aria-label={`${g.name}: ${LABEL[s]}. Tap to change`}
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  onClick={() => cycle(g.id)}
                  className={cn(
                    "h-7 w-16 shrink-0 rounded-md border text-[10px] uppercase tracking-[0.12em] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                    s === "yes" && "border-foreground bg-foreground text-background",
                    s === "maybe" && "border-foreground text-foreground",
                    s === "no" && "border-border text-muted-foreground line-through",
                    s === "none" && "border-dashed border-border text-muted-foreground"
                  )}
                >
                  {LABEL[s]}
                </motion.button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
RsvpList.displayName = "RsvpList";

export { RsvpList };
export default RsvpList;
