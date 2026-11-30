"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SectionBackdropWordProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Words crossfaded behind the content, one per section, in page order. */
  words: string[];
  /** Tall scroll space driving the crossfade, in vh per word. */
  vhPerWord?: number;
}

/** A giant quiet word sits behind the content and crossfades to the next as you scroll. */
const SectionBackdropWord = React.forwardRef<HTMLDivElement, SectionBackdropWordProps>(
  ({ words, vhPerWord = 100, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const trackRef = React.useRef<HTMLDivElement>(null);
    const [index, setIndex] = React.useState(0);

    React.useEffect(() => {
      const onScroll = () => {
        const el = trackRef.current;
        if (!el || el.offsetHeight === 0) return;
        const v = Math.min(0.999, Math.max(0, (window.scrollY - el.offsetTop + window.innerHeight / 2) / el.offsetHeight));
        setIndex(Math.min(words.length - 1, Math.floor(v * words.length)));
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }, [words.length]);

    const word = words[reduce ? 0 : index] ?? "";
    return (
      <div ref={ref} className={cn("relative", className)} {...props}>
        <div ref={trackRef} style={{ minHeight: `${words.length * vhPerWord}vh` }}>
          <div className="pointer-events-none sticky top-0 flex h-screen items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={word}
                aria-hidden="true"
                className="select-none text-[18vw] font-bold leading-none text-muted-foreground/15"
                initial={reduce ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -40 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                {word}
              </motion.span>
            </AnimatePresence>
            <span className="sr-only" role="status">{word}</span>
          </div>
        </div>
      </div>
    );
  }
);
SectionBackdropWord.displayName = "SectionBackdropWord";

export { SectionBackdropWord };
