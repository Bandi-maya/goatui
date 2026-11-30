"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon, CircleBtn, mod, SPRING, type CarouselSlide } from "./carousel-shared";

export interface WalletStackGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos fanned like cards in a wallet. */
  slides: readonly CarouselSlide[];
  /** Initial front index. */
  defaultIndex?: number;
  /** Called when the front card changes. */
  onIndexChange?: (index: number) => void;
}

/** Photos fanned like cards in a wallet; click one (or step with chevrons) to spring it to the front. */
const WalletStackGallery = React.forwardRef<HTMLElement, WalletStackGalleryProps>(
  ({ slides, defaultIndex = 0, onIndexChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const n = slides.length;
    const [front, setFront] = React.useState(() => (n > 0 ? Math.min(defaultIndex, n - 1) : 0));

    const go = React.useCallback(
      (d: number) =>
        setFront((f) => {
          const next = mod(f + d, n);
          if (next !== f) onIndexChange?.(next);
          return next;
        }),
      [n, onIndexChange]
    );
    const pick = (i: number) =>
      setFront((f) => {
        if (i !== f) onIndexChange?.(i);
        return i;
      });

    const active = n > 0 ? slides[Math.min(front, n - 1)] : undefined;

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-md select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Wallet photo stack"}
        {...props}
      >
        <div className="relative mx-auto h-72 w-full max-w-xs">
          {slides.map((p, i) => {
            const off = n > 0 ? mod(i - front, n) : 0;
            const centered = off > n / 2 ? off - n : off;
            return (
              <motion.button
                key={p.src}
                type="button"
                aria-label={`Bring ${p.title ?? p.alt} to front`}
                aria-current={off === 0}
                onClick={() => pick(i)}
                initial={false}
                animate={{
                  x: centered * 34,
                  y: off === 0 ? -8 : Math.abs(centered) * 6,
                  rotate: reduce ? 0 : centered * 6,
                  scale: off === 0 ? 1 : 0.94,
                  opacity: Math.abs(centered) > 2 ? 0 : 1,
                }}
                transition={SPRING}
                style={{ zIndex: 20 - Math.abs(centered), marginLeft: "-5rem", marginTop: "-7rem" }}
                className="absolute left-1/2 top-1/2 h-56 w-40 cursor-pointer overflow-hidden rounded-md border border-border bg-card shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <img src={p.src} alt={p.alt} draggable={false} className="pointer-events-none h-full w-full object-cover" />
              </motion.button>
            );
          })}
        </div>
        <div className="mt-3 flex items-center justify-center gap-3">
          <CircleBtn label="Previous photo" onClick={() => go(-1)} className="h-8 w-8">
            <ChevronLeftIcon size={15} />
          </CircleBtn>
          <span className="min-w-0 truncate text-xs font-semibold text-foreground" aria-live="polite">
            {active ? (active.title ?? active.alt) : ""}
          </span>
          <CircleBtn label="Next photo" onClick={() => go(1)} className="h-8 w-8">
            <ChevronRightIcon size={15} />
          </CircleBtn>
        </div>
      </section>
    );
  }
);
WalletStackGallery.displayName = "WalletStackGallery";

export { WalletStackGallery };
