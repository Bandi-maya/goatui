"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";

export interface ChronicleEntry {
  id: string | number;
  year: string;
  title: string;
  detail?: string;
}

export interface ChronicleProps extends React.HTMLAttributes<HTMLDivElement> {
  entries?: ChronicleEntry[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_ENTRIES: ChronicleEntry[] = [
  { id: 1, year: "2019", title: "First sketch", detail: "A single table and a notebook. No name yet." },
  { id: 2, year: "2021", title: "Studio", detail: "Three people, one shared desk, a lot of paper." },
  { id: 3, year: "2023", title: "Public launch", detail: "The first version went out to forty readers." },
  { id: 4, year: "2025", title: "Second edition", detail: "Rebuilt from the ground up, with fewer parts." },
];

const Chronicle = React.forwardRef<HTMLDivElement, ChronicleProps>(
  ({ className, entries = DEFAULT_ENTRIES, title = "Chronicle", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [open, setOpen] = React.useState<string | number | null>(entries[entries.length - 1]?.id ?? null);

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
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="whitespace-nowrap font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">
            {entries[0]?.year}{"\u2013"}{entries[entries.length - 1]?.year}
          </p>
        </div>

        <ol className="mt-1 divide-y divide-dashed divide-border">
          {entries.map((e, i) => {
            const isOpen = open === e.id;
            const last = i === entries.length - 1;
            return (
              <li key={e.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : e.id)}
                  className="flex w-full items-center gap-3 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="min-w-0 flex-1 sm:flex sm:items-center sm:gap-3">
                    <span
                      className={clsx(
                        "block sm:w-11 shrink-0 font-serif text-base sm:text-xl leading-none tabular-nums",
                        last ? "text-primary" : "text-foreground"
                      )}
                    >
                      {e.year}
                    </span>
                    <span className="mt-1 block min-w-0 text-xs sm:mt-0 sm:flex-1 sm:truncate sm:text-sm font-semibold leading-snug text-foreground">{e.title}</span>
                  </span>
                  {e.detail && (
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.18, ease: EASE_OUT }}
                      className="shrink-0 text-muted-foreground"
                    >
                      <HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={2} />
                    </motion.span>
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && e.detail && (
                    <motion.div
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <p className="pb-3 sm:pl-14 pr-6 font-serif text-xs sm:text-sm italic leading-relaxed text-muted-foreground">
                        {e.detail}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }
);
Chronicle.displayName = "Chronicle";

export { Chronicle };
export default Chronicle;
