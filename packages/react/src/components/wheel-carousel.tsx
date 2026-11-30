"use client";

import * as React from "react";
import { motion, type PanInfo } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronUpIcon,
  ChevronDownIcon,
  mod,
  pad2,
  useT,
} from "./carousel-shared";

export interface WheelItem {
  /** Card heading. */
  title: string;
  /** Supporting line. */
  description?: string;
}

export interface WheelCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Text cards on the vertical dial. */
  items: readonly WheelItem[];
  /** Called when the centred item changes. */
  onIndexChange?: (index: number) => void;
}

/** Vertical dial; drag, scroll or use the chevrons to spin. */
const WheelCarousel = React.forwardRef<HTMLElement, WheelCarouselProps>(
  ({ items, onIndexChange, className, ...props }, ref) => {
    const t = useT();
    const [index, setIndex] = React.useState(0);
    const n = items.length;

    const go = (d: number) => {
      if (n === 0) return;
      setIndex((i) => {
        const v = mod(i + d, n);
        if (v !== i) onIndexChange?.(v);
        return v;
      });
    };

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-md select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Wheel carousel"}
        {...props}
      >
        <div className="relative h-56 overflow-hidden rounded-md border border-border bg-card [perspective:800px]">
          <motion.div
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.15}
            onDragEnd={(_e, info: PanInfo) => {
              if (info.offset.y < -40 || info.velocity.y < -300) go(1);
              else if (info.offset.y > 40 || info.velocity.y > 300) go(-1);
            }}
            onWheel={(e) => {
              if (Math.abs(e.deltaY) > 24) go(e.deltaY > 0 ? 1 : -1);
            }}
          >
            {items.map((w, i) => {
              const off = i - index;
              const a = Math.abs(off);
              if (a > 2) return null;
              return (
                <motion.div
                  key={i}
                  className="absolute inset-x-6 top-1/2 flex h-20 items-center justify-between gap-3 rounded-md border border-border bg-card px-4 shadow-sm"
                  initial={false}
                  animate={{
                    top: `calc(50% + ${off * 64}px)`,
                    y: "-50%",
                    rotateX: off * -32,
                    scale: 1 - a * 0.07,
                    opacity: 1 - a * 0.3,
                    zIndex: 10 - a,
                  }}
                  transition={t}
                  aria-hidden={off !== 0}
                >
                  <div>
                    <p className="text-sm font-bold text-foreground">{w.title}</p>
                    {w.description ? <p className="text-xs text-muted-foreground">{w.description}</p> : null}
                  </div>
                  <span className="text-xs font-bold tabular-nums text-muted-foreground">{pad2(i + 1)}</span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
        <div className="mt-3 flex items-center justify-center gap-3">
          <CircleBtn onClick={() => go(-1)} label="Previous item" disabled={n === 0}>
            <ChevronUpIcon size={18} />
          </CircleBtn>
          <span className="text-xs font-semibold tabular-nums text-muted-foreground">
            {n > 0 ? `${index + 1} / ${n}` : "0 / 0"}
          </span>
          <CircleBtn onClick={() => go(1)} label="Next item" disabled={n === 0}>
            <ChevronDownIcon size={18} />
          </CircleBtn>
        </div>
      </section>
    );
  }
);
WheelCarousel.displayName = "WheelCarousel";

export { WheelCarousel };
