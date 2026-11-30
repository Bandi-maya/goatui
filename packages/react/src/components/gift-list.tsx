"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, useReducedMotion } from "framer-motion";

export interface GiftItem {
  id: string;
  name: string;
  gift: string;
  price: number;
}

export interface GiftListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items?: GiftItem[];
  currency?: string;
  title?: string;
  subtitle?: string;
  onChange?: (stages: Record<string, number>) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const STAGES = ["Idea", "Bought", "Wrapped"];

const DEFAULT_ITEMS: GiftItem[] = [
  { id: "a", name: "Mum", gift: "Scarf", price: 40 },
  { id: "b", name: "Dev", gift: "Book", price: 18 },
  { id: "c", name: "Asha", gift: "Mug", price: 25 },
  { id: "d", name: "Nan", gift: "Tea", price: 55 },
];

const GiftList = React.forwardRef<HTMLDivElement, GiftListProps>(
  ({ className, items = DEFAULT_ITEMS, currency = "$", title = "Gifts", subtitle = "December", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [stage, setStage] = React.useState<Record<string, number>>({ a: 1 });
    const spent = items.reduce((n, i) => n + ((stage[i.id] ?? 0) >= 1 ? i.price : 0), 0);

    const bump = (id: string) => {
      const next = { ...stage, [id]: ((stage[id] ?? 0) + 1) % STAGES.length };
      setStage(next);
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
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 truncate text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
          </div>
          <span className="shrink-0 font-serif text-lg leading-none tabular-nums text-foreground">
            {currency}
            {spent}
          </span>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {items.map((i) => {
            const s = stage[i.id] ?? 0;
            return (
              <li key={i.id} className="flex items-center gap-2 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-serif text-base leading-tight text-foreground">{i.name}</p>
                  <p className="mt-0.5 truncate text-[10px] uppercase tracking-[0.12em] tabular-nums text-muted-foreground">
                    {i.gift} · {currency}
                    {i.price}
                  </p>
                </div>
                <motion.button
                  type="button"
                  aria-label={`${i.name} gift, ${STAGES[s]}`}
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  onClick={() => bump(i.id)}
                  className={cn(
                    "h-7 w-16 shrink-0 rounded-md border text-[10px] uppercase tracking-[0.12em] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                    s === 0 && "border-border text-muted-foreground hover:bg-muted",
                    s === 1 && "border-foreground text-foreground",
                    s === 2 && "border-transparent bg-foreground text-background"
                  )}
                >
                  {STAGES[s]}
                </motion.button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
GiftList.displayName = "GiftList";

export { GiftList };
export default GiftList;
