"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BENTO_TILE, BENTO_SPRING, BentoChevronDownIcon } from "./bento-shared";

export interface BentoFaqItem {
  question: string;
  answer: string;
}

export interface BentoFaqProps extends React.ComponentPropsWithoutRef<"section"> {
  faqs?: BentoFaqItem[];
  /** Controlled open index. */
  open?: number | null;
  defaultOpen?: number | null;
  onOpenChange?: (open: number | null) => void;
}

const DEFAULT_FAQS: BentoFaqItem[] = [
  { question: "Is it really copy-paste?", answer: "Yes. Every component is one self-contained TSX file. No package to install, no version to chase." },
  { question: "Does dark mode work?", answer: "Every pixel reads the site's theme tokens, so light and dark both work with zero extra code." },
  { question: "What about motion?", answer: "Springs are hand-tuned per component, and every animation collapses when the user prefers reduced motion." },
  { question: "Can I change the icons?", answer: "All icons come from Hugeicons free set. Swap any import for another icon in one line." },
  { question: "Does it work at 360px?", answer: "Every component is checked at 360, 768 and 1280. Layouts reflow, nothing stretches." },
  { question: "MIT licensed?", answer: "Copy it, ship it, sell what you build with it. No attribution needed." },
];

/** FAQ bento: accordion tiles in a two-column grid. */
const BentoFAQ = React.forwardRef<HTMLElement, BentoFaqProps>(
  ({ faqs = DEFAULT_FAQS, open, defaultOpen = 0, onOpenChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState<number | null>(defaultOpen);
    const current = open !== undefined ? open : inner;
    const setOpen = (v: number | null) => {
      if (open === undefined) setInner(v);
      onOpenChange?.(v);
    };
    const t = reduce ? { duration: 0 } : (BENTO_SPRING as never);
    return (
      <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="FAQ bento" {...props}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {faqs.map((f, i) => {
            const on = current === i;
            return (
              <div key={f.question} className={cn(BENTO_TILE, "overflow-hidden")}>
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpen(on ? null : i)}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left"
                >
                  <span className="text-sm font-bold text-foreground">{f.question}</span>
                  <motion.span animate={{ rotate: on ? 180 : 0 }} transition={t} className="shrink-0 text-muted-foreground">
                    <BentoChevronDownIcon size={16} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={t}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-4 text-xs leading-relaxed text-muted-foreground">{f.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    );
  }
);
BentoFAQ.displayName = "BentoFAQ";

export { BentoFAQ };
