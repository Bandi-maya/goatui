"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, MinusSignIcon } from "@hugeicons/core-free-icons";

export interface RateTier {
  from: number; // inclusive lower bound
  price: number; // per unit
}

export interface RateLadderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  tiers?: RateTier[];
  defaultValue?: number;
  onChange?: (quantity: number, total: number) => void;
  title?: string;
  unit?: string;
  currency?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_TIERS: RateTier[] = [
  { from: 1, price: 12 },
  { from: 10, price: 9 },
  { from: 50, price: 7 },
];

const RateLadder = React.forwardRef<HTMLDivElement, RateLadderProps>(
  (
    { className, tiers = DEFAULT_TIERS, defaultValue = 10, onChange, title = "Seats", unit = "seat", currency = "$", ...props },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const [qty, setQty] = React.useState(defaultValue);

    const activeIdx = tiers.reduce((acc, t, i) => (qty >= t.from ? i : acc), 0);
    const price = tiers[activeIdx].price;
    const total = qty * price;

    const set = (n: number) => {
      const q = Math.max(1, Math.min(999, n));
      setQty(q);
      onChange?.(q, q * (tiers[tiers.reduce((acc, t, i) => (q >= t.from ? i : acc), 0)].price));
    };
    const step = (dir: 1 | -1) => {
      // Step by the size of the current band so the ladder is easy to climb.
      const inc = qty >= 50 ? 10 : qty >= 10 ? 5 : 1;
      set(qty + dir * inc);
    };

    const label = (i: number) => {
      const next = tiers[i + 1];
      return next ? (next.from - 1 === tiers[i].from ? `${tiers[i].from}` : `${tiers[i].from}\u2013${next.from - 1}`) : `${tiers[i].from}+`;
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
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="whitespace-nowrap font-serif text-xs sm:text-sm italic text-muted-foreground">per {unit}</p>
        </div>

        <ul className="mt-2 overflow-hidden rounded-md border border-border">
          {tiers.map((t, i) => {
            const active = i === activeIdx;
            return (
              <li
                key={t.from}
                aria-current={active ? "true" : undefined}
                className={clsx(
                  "flex items-baseline justify-between gap-2 px-3 py-2 transition-colors duration-150",
                  i > 0 && "border-t border-border",
                  active ? "bg-foreground text-background" : "text-foreground"
                )}
              >
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em]">{label(i)}</span>
                <span className="font-serif text-lg sm:text-xl leading-none tabular-nums">
                  {currency}
                  {t.price}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-center overflow-hidden rounded-md border border-border" role="group" aria-label="Quantity">
            <motion.button
              type="button"
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              onClick={() => step(-1)}
              aria-label="Fewer"
              className="flex h-8 w-8 items-center justify-center text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
            >
              <HugeiconsIcon icon={MinusSignIcon} size={14} strokeWidth={2} />
            </motion.button>
            <span className="w-9 border-x border-border text-center font-serif text-base tabular-nums leading-8 text-foreground" aria-live="polite">
              {qty}
            </span>
            <motion.button
              type="button"
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              onClick={() => step(1)}
              aria-label="More"
              className="flex h-8 w-8 items-center justify-center text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
            >
              <HugeiconsIcon icon={Add01Icon} size={14} strokeWidth={2} />
            </motion.button>
          </div>
          <div className="text-right">
            <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">Total</p>
            <p className="font-serif text-xl sm:text-2xl leading-none tabular-nums text-foreground">
              {currency}
              {total.toLocaleString("en-US")}
            </p>
          </div>
        </div>
      </div>
    );
  }
);
RateLadder.displayName = "RateLadder";

export { RateLadder };
export default RateLadder;
