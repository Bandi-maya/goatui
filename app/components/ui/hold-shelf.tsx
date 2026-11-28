"use client";

import * as React from "react";
import { clsx } from "clsx";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface HoldItem {
  id: string;
  title: string;
  author: string;
  /** Days left to collect. */
  days: number;
}

export interface HoldShelfProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items?: HoldItem[];
  title?: string;
  subtitle?: string;
  onChange?: (collected: string[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_ITEMS: HoldItem[] = [
  { id: "a", title: "Emma", author: "Austen", days: 1 },
  { id: "b", title: "Ulysses", author: "Joyce", days: 3 },
  { id: "c", title: "Beloved", author: "Roth", days: 5 },
  { id: "d", title: "Walden", author: "Muir", days: 6 },
];

const HoldShelf = React.forwardRef<HTMLDivElement, HoldShelfProps>(
  ({ className, items = DEFAULT_ITEMS, title = "On hold", subtitle = "Main library", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [done, setDone] = React.useState<string[]>([]);
    const left = items.filter((i) => !done.includes(i.id));

    const take = (id: string) => {
      const next = [...done, id];
      setDone(next);
      onChange?.(next);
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
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 truncate text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
          </div>
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">
            {left.length} left
          </span>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          <AnimatePresence initial={false}>
            {items.map((i) => {
              const got = done.includes(i.id);
              return (
                <motion.li
                  key={i.id}
                  layout={!reduceMotion}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="flex items-center gap-2 py-2.5"
                >
                  <div className="min-w-0 flex-1">
                    <p className={clsx("truncate font-serif text-base leading-tight", got ? "text-muted-foreground line-through" : "text-foreground")}>
                      {i.title}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      {i.author}
                      {!got && <span className={clsx(i.days <= 1 && "text-primary")}> · {i.days}d</span>}
                    </p>
                  </div>
                  <motion.button
                    type="button"
                    disabled={got}
                    aria-pressed={got}
                    aria-label={`Collect ${i.title}`}
                    whileTap={reduceMotion || got ? undefined : { scale: 0.96 }}
                    transition={{ duration: 0.15, ease: EASE_OUT }}
                    onClick={() => take(i.id)}
                    className={clsx(
                      "flex h-7 w-16 shrink-0 items-center justify-center rounded-md border text-[10px] uppercase tracking-[0.12em] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                      got ? "border-transparent bg-foreground text-background" : "border-border text-foreground hover:bg-muted"
                    )}
                  >
                    {got ? <HugeiconsIcon icon={Tick01Icon} size={14} /> : "Collect"}
                  </motion.button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    );
  }
);
HoldShelf.displayName = "HoldShelf";

export { HoldShelf };
export default HoldShelf;
