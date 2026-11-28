"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export interface OnThisDayItem {
  year: string;
  text: string;
}
export interface OnThisDayEntry {
  date: string;
  events: OnThisDayItem[];
  births: OnThisDayItem[];
}

export interface OnThisDayProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  days?: OnThisDayEntry[];
  subtitle?: string;
  onChange?: (state: { date: string; tab: "Events" | "Births" }) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_DAYS: OnThisDayEntry[] = [
  {
    date: "14 March",
    events: [
      { year: "1879", text: "Einstein is born" },
      { year: "1948", text: "First Pune daily" },
      { year: "2018", text: "Hawking dies" },
    ],
    births: [
      { year: "1933", text: "Michael Caine" },
      { year: "1964", text: "Rita Dove" },
    ],
  },
  {
    date: "15 March",
    events: [
      { year: "44 BC", text: "Caesar is killed" },
      { year: "1985", text: "First .com name" },
    ],
    births: [
      { year: "1937", text: "Ruth Mensah" },
      { year: "1963", text: "Bret Easton" },
    ],
  },
];

const TABS = ["Events", "Births"] as const;

const OnThisDay = React.forwardRef<HTMLDivElement, OnThisDayProps>(
  ({ className, days = DEFAULT_DAYS, subtitle = "On this day", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [d, setD] = React.useState(0);
    const [tab, setTab] = React.useState<(typeof TABS)[number]>("Events");
    const day = days[d];
    const items = tab === "Events" ? day.events : day.births;

    const step = (delta: number) => {
      const n = Math.min(days.length - 1, Math.max(0, d + delta));
      setD(n);
      onChange?.({ date: days[n].date, tab });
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
            <h3 className="truncate font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{day.date}</h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
          </div>
          <div className="flex shrink-0 gap-1">
            {[-1, 1].map((delta) => (
              <motion.button
                key={delta}
                type="button"
                aria-label={delta < 0 ? "Previous day" : "Next day"}
                disabled={d + delta < 0 || d + delta > days.length - 1}
                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.15, ease: EASE_OUT }}
                onClick={() => step(delta)}
                className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted-foreground outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
              >
                <HugeiconsIcon icon={delta < 0 ? ArrowLeft01Icon : ArrowRight01Icon} size={14} />
              </motion.button>
            ))}
          </div>
        </div>

        <div role="tablist" className="mt-2 flex gap-4 border-b border-border">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => {
                setTab(t);
                onChange?.({ date: day.date, tab: t });
              }}
              className={clsx(
                "relative -mb-px pb-2 text-[10px] uppercase tracking-[0.14em] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                tab === t ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {t}
              {tab === t && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-foreground" />}
            </button>
          ))}
        </div>

        <motion.ul
          key={`${d}-${tab}`}
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          className="divide-y divide-dashed divide-border"
        >
          {items.map((it) => (
            <li key={it.year + it.text} className="py-2.5">
              <span className="block text-[10px] uppercase tracking-[0.12em] tabular-nums text-muted-foreground">{it.year}</span>
              <span className="block font-serif text-base leading-snug text-foreground">{it.text}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    );
  }
);
OnThisDay.displayName = "OnThisDay";

export { OnThisDay };
export default OnThisDay;
