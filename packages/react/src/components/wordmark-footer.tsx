"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { FooterLinkCols, useMotionOk, type FooterColumn } from "../lib/sections";
import { cn } from "../lib/utils";

export interface WordmarkFooterProps extends React.HTMLAttributes<HTMLElement> {
  "aria-label": string;
  columns?: FooterColumn[];
  /** The giant word rendered at the bottom. */
  wordmark?: string;
  /** Small print under the wordmark. */
  fine?: string;
}

/** Giant wordmark footer: letters rise in on scroll, then bounce on touch. */
const WordmarkFooter = React.forwardRef<HTMLElement, WordmarkFooterProps>(
  ({ className, "aria-label": ariaLabel, columns = [], wordmark = "Brand", fine, ...props }, ref) => {
    const ok = useMotionOk();
    const localRef = React.useRef<HTMLElement | null>(null);
    const inView = useInView(localRef, { once: true, amount: 0.3 });
    const setRefs = (el: HTMLElement | null) => {
      localRef.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = el;
    };
    return (
      <section ref={setRefs} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <FooterLinkCols columns={columns} />
          <div className="mt-10 overflow-hidden text-center" role="img" aria-label={wordmark}>
            {wordmark.split("").map((c, i) => (
              <span key={i} aria-hidden="true" className="inline-block overflow-hidden">
                <motion.span
                  initial={false}
                  animate={{ y: inView || !ok ? "0%" : "110%" }}
                  transition={{ type: "spring", stiffness: 160, damping: 14, delay: ok ? i * 0.05 : 0 }}
                  whileHover={ok ? { y: "-10%", scale: 1.06 } : undefined}
                  whileTap={ok ? { y: "-16%" } : undefined}
                  className="inline-block text-[13vw] font-black leading-none tracking-tight text-foreground sm:text-8xl"
                >
                  {c === " " ? "\u00a0" : c}
                </motion.span>
              </span>
            ))}
          </div>
          {fine && <p className="mt-6 text-center text-xs tabular-nums text-muted-foreground">{fine}</p>}
        </div>
      </section>
    );
  }
);
WordmarkFooter.displayName = "WordmarkFooter";

export { WordmarkFooter };
