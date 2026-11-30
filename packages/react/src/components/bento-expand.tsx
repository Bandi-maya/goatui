"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BENTO_TILE, BENTO_SPRING, BentoSpark, BentoChartIcon, BentoUsersIcon, BentoRocketIcon, BentoChevronDownIcon } from "./bento-shared";

export interface BentoExpandItem {
  icon?: React.ReactNode;
  title: string;
  text: string;
  /** Longer body shown while open. */
  more: string;
  /** Optional sparkline points shown while open. */
  points?: number[];
  /** Label of the action button shown while open. */
  actionLabel?: string;
  onAction?: () => void;
}

export interface BentoExpandProps extends React.ComponentPropsWithoutRef<"section"> {
  items?: BentoExpandItem[];
  /** Index of the open tile, controlled. */
  open?: number | null;
  /** Initially open tile, uncontrolled. Default: none. */
  defaultOpen?: number | null;
  onOpenChange?: (open: number | null) => void;
  /** Hint line under the grid. Pass null to hide. */
  hint?: React.ReactNode;
}

const DEFAULT_ITEMS: BentoExpandItem[] = [
  { icon: <BentoChartIcon />, title: "Analytics", text: "Live numbers for every component.", more: "Track copies, remixes and ratings per component, with weekly trends and per-theme breakdowns.", points: [3, 5, 4, 7, 8, 6, 9] },
  { icon: <BentoUsersIcon />, title: "Community", text: "12k builders sharing remixes.", more: "Remix galleries, themed forks and a weekly showcase of the best community builds." },
  { icon: <BentoRocketIcon />, title: "Releases", text: "New drops every week.", more: "Every Friday: new families, refinements from real usage, and migration notes when tokens change." },
];

/** Expanding bento: tap a tile and it grows to full width with more content. */
const BentoExpand = React.forwardRef<HTMLElement, BentoExpandProps>(
  ({ items = DEFAULT_ITEMS, open, defaultOpen = null, onOpenChange, hint = "Tap a tile to open it", className, ...props }, ref) => {
    const [inner, setInner] = React.useState<number | null>(defaultOpen);
    const current = open !== undefined ? open : inner;
    const setOpen = (v: number | null) => {
      if (open === undefined) setInner(v);
      onOpenChange?.(v);
    };
    const reduce = useReducedMotion();
    return (
      <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Expanding bento" {...props}>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
          {items.map((e, i) => {
            const isOpen = current === i;
            return (
              <motion.article
                key={e.title}
                layout
                transition={reduce ? { duration: 0 } : (BENTO_SPRING as never)}
                style={{ gridColumn: isOpen ? "1 / -1" : undefined }}
                className={cn(BENTO_TILE, "cursor-pointer", isOpen ? "p-4 sm:p-5" : "p-3", !isOpen && i === 0 && "max-sm:col-span-1 sm:max-lg:col-span-2")}
                onClick={() => setOpen(isOpen ? null : i)}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onKeyDown={(ev) => {
                  if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    setOpen(isOpen ? null : i);
                  }
                }}
              >
                <motion.div layout="position" className={cn("flex items-center", isOpen ? "gap-3" : "gap-2.5")}>
                  {e.icon && (
                    <span className={cn("flex shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary", isOpen ? "h-9 w-9" : "h-8 w-8")}>
                      {e.icon}
                    </span>
                  )}
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-foreground">{e.title}</h3>
                    <p className="truncate text-xs text-muted-foreground">{e.text}</p>
                  </div>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: reduce ? 0 : 0.25 }}
                    className="ml-auto shrink-0 text-muted-foreground"
                  >
                    <BentoChevronDownIcon size={15} strokeWidth={2} />
                  </motion.span>
                </motion.div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="more"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={reduce ? { duration: 0 } : (BENTO_SPRING as never)}
                      className="overflow-hidden"
                    >
                      <div className="pt-4">
                        <p className="text-sm leading-relaxed text-muted-foreground">{e.more}</p>
                        {e.points && <BentoSpark points={e.points} className="mt-3 h-10 w-full" />}
                        <button
                          type="button"
                          onClick={(ev) => {
                            ev.stopPropagation();
                            e.onAction?.();
                          }}
                          className="mt-4 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                        >
                          {e.actionLabel ?? "Learn more"}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
        {hint != null && <p className="mt-2 text-center text-xs text-muted-foreground">{hint}</p>}
      </section>
    );
  }
);
BentoExpand.displayName = "BentoExpand";

export { BentoExpand };
