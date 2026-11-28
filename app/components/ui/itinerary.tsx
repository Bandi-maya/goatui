"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";

export interface ItineraryLeg {
  id: string | number;
  from: string;
  to: string;
  depart: string;
  arrive: string;
  duration: string;
  detail: string;
  /** layover after this leg, e.g. "2h 10m in Mumbai" */
  layover?: string;
}

export interface ItineraryProps extends React.HTMLAttributes<HTMLDivElement> {
  legs?: ItineraryLeg[];
  title?: string;
  subtitle?: string;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_LEGS: ItineraryLeg[] = [
  { id: 1, from: "DEL", to: "BOM", depart: "06:40", arrive: "08:50", duration: "2h 10m", detail: "Flight 6E 211, Gate 14", layover: "2h 40m in Mumbai" },
  { id: 2, from: "BOM", to: "GOI", depart: "11:30", arrive: "12:40", duration: "1h 10m", detail: "Flight 6E 604, Gate 7" },
];

const Itinerary = React.forwardRef<HTMLDivElement, ItineraryProps>(
  ({ className, legs = DEFAULT_LEGS, title = "Delhi to Goa", subtitle = "Sat 28 Nov", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [open, setOpen] = React.useState<ItineraryLeg["id"] | null>(null);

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

        <ol className="mt-1">
          {legs.map((l) => {
            const isOpen = open === l.id;
            return (
              <li key={l.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : l.id)}
                  className="flex w-full items-start gap-2 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-lg leading-none tabular-nums text-foreground">
                      {l.depart}
                      <span className="mx-1.5 text-muted-foreground">to</span>
                      {l.arrive}
                    </span>
                    <span className="mt-1.5 block text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      {l.from} - {l.to} · {l.duration}
                    </span>
                  </span>
                  <span className={clsx("mt-0.5 shrink-0 text-muted-foreground transition-transform duration-200", isOpen && "rotate-180")}>
                    <HugeiconsIcon icon={ArrowDown01Icon} size={14} />
                  </span>
                </button>
                {isOpen && (
                  <motion.p
                    initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                    className="mb-3 border-l border-border pl-3 text-xs text-muted-foreground"
                  >
                    {l.detail}
                  </motion.p>
                )}
                {l.layover && (
                  <p className="border-y border-dashed border-border py-1.5 font-serif text-xs italic text-primary">{l.layover}</p>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    );
  }
);
Itinerary.displayName = "Itinerary";

export { Itinerary };
export default Itinerary;
