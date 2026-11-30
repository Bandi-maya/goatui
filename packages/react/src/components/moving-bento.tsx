"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BENTO_TILE, BENTO_SPRING, BentoFlashIcon, BentoMoonIcon, BentoRocketIcon, BentoShieldIcon, BentoStarIcon, BentoChartIcon, BentoQuoteIcon, BentoCheckCircleIcon, BentoClockIcon } from "./bento-shared";

export interface MovingBentoCard {
  icon?: React.ReactNode;
  title: string;
  body: string;
}

export interface MovingBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  /** Sets of cards; the grid cycles one set at a time. */
  sets?: MovingBentoCard[][];
  /** Cycle interval in ms. Default 3000. */
  interval?: number;
  hint?: React.ReactNode;
}

const DEFAULT_SETS: MovingBentoCard[][] = [
  [
    { icon: <BentoFlashIcon size={17} />, title: "Instant interactions", body: "Springs and gestures tuned by hand, no CSS approximations." },
    { icon: <BentoMoonIcon size={17} />, title: "True dark mode", body: "Every pixel reads theme tokens. One token set." },
    { icon: <BentoRocketIcon size={17} />, title: "Zero install", body: "Copy the file. Nothing else to add." },
  ],
  [
    { icon: <BentoShieldIcon size={17} />, title: "Accessible by default", body: "Keyboard support, focus rings, ARIA roles." },
    { icon: <BentoStarIcon size={17} />, title: "4.9 average rating", body: "From 2,400 builders this week." },
    { icon: <BentoChartIcon size={17} />, title: "12k copies a day", body: "And climbing every single week." },
  ],
  [
    { icon: <BentoQuoteIcon size={17} />, title: "Feels hand-made", body: "Priya, design lead, after pasting three grids." },
    { icon: <BentoCheckCircleIcon size={17} />, title: "613 shipped", body: "Each one checked at three widths." },
    { icon: <BentoClockIcon size={17} />, title: "Ships weekly", body: "New packs land every Friday." },
  ],
];

/** Moving bento: a fixed grid whose cards swap content on a timer. */
const MovingBento = React.forwardRef<HTMLElement, MovingBentoProps>(
  ({ sets = DEFAULT_SETS, interval = 3000, hint = "Content cycles every few seconds - the grid stays put.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [set, setSet] = React.useState(0);
    React.useEffect(() => {
      if (reduce || sets.length < 2) return;
      const id = setInterval(() => setSet((s) => (s + 1) % sets.length), interval);
      return () => clearInterval(id);
    }, [reduce, sets.length, interval]);
    const t = reduce ? { duration: 0 } : (BENTO_SPRING as never);
    return (
      <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Moving bento" {...props}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {sets[set].map((c, i) => (
            <div key={i} className={cn(BENTO_TILE, "h-32 overflow-hidden p-4")}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={set + "-" + i}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -14 }}
                  transition={t}
                  className="flex h-full flex-col gap-1.5"
                >
                  {c.icon && <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">{c.icon}</span>}
                  <p className="text-sm font-bold text-foreground">{c.title}</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">{c.body}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          ))}
        </div>
        {hint != null && <p className="mt-2 text-center text-xs text-muted-foreground">{hint}</p>}
      </section>
    );
  }
);
MovingBento.displayName = "MovingBento";

export { MovingBento };
