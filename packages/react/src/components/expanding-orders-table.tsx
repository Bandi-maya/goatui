"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronRightIcon } from "../lib/table-shared";
import { FOCUS_RING } from "./check-box";

export interface ExpandingOrder {
  id: string;
  who: string;
  total: string;
  items: string[];
}

export interface ExpandingOrdersTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  orders?: ExpandingOrder[];
  /** One order open at a time; index of the controlled open row. */
  openIndex?: number;
  defaultOpenIndex?: number;
  onOpenChange?: (index: number) => void;
  caption?: string;
}

const DEMO_ORDERS: ExpandingOrder[] = [
  { id: "ORD-2291", who: "Mira Shah", total: "$128.00", items: ["Riso poster ×2", "Kraft mailer", "Tracking"] },
  { id: "ORD-2290", who: "Jonas Weber", total: "$64.00", items: ["Riso poster ×1"] },
  { id: "ORD-2289", who: "Ana Sousa", total: "$212.50", items: ["Zine bundle", "Sticker sheet ×4", "Tube mailer"] },
  { id: "ORD-2288", who: "Ken Watanabe", total: "$89.90", items: ["Photo print A3 ×2"] },
];

/** Order rows that spring open into an item list, one at a time. Migration of gallery TableV27. */
const ExpandingOrdersTable = React.forwardRef<HTMLDivElement, ExpandingOrdersTableProps>(
  ({ orders = DEMO_ORDERS, openIndex, defaultOpenIndex = -1, onOpenChange, caption = "One order open at a time", className, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [inner, setInner] = React.useState(defaultOpenIndex);
    const open = openIndex ?? inner;
    const setOpen = (i: number) => {
      if (openIndex === undefined) setInner(i);
      onOpenChange?.(i);
    };
    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <ul className="grid gap-1.5">
          {orders.map((o, i) => {
            const isOpen = open === i;
            return (
              <li key={o.id} className={cn("overflow-hidden rounded-xl border border-border bg-card transition-colors", isOpen && "border-primary/40")}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className={cn("flex w-full items-center gap-2 px-3 py-2.5 text-left", FOCUS_RING)}
                >
                  <motion.span animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.15 }} className="text-muted-foreground">
                    <ChevronRightIcon size={15} />
                  </motion.span>
                  <span className="w-24 shrink-0 font-mono text-[12px] font-semibold text-foreground">{o.id}</span>
                  <span className="min-w-0 flex-1 truncate text-[13px] text-foreground">{o.who}</span>
                  <span className="shrink-0 text-[13px] font-bold tabular-nums text-foreground">{o.total}</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0.1 : 0.22, ease: [0.32, 0.72, 0, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="grid gap-1 border-t border-border bg-muted/30 px-4 py-2.5">
                        {o.items.map((it) => (
                          <li key={it} className="text-[12px] text-foreground">{it}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
        {caption && <p className="mt-1.5 text-center text-[11px] text-muted-foreground">{caption}</p>}
      </div>
    );
  }
);
ExpandingOrdersTable.displayName = "ExpandingOrdersTable";

export { ExpandingOrdersTable };
