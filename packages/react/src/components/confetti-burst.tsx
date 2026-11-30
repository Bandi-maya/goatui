"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ConfettiBurstProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Change this value to fire a burst. */
  fireKey: string | number;
  /** Pieces per burst. */
  count?: number;
  /** Piece colors (any CSS color). Defaults use theme tokens plus sky, emerald and amber - never purple. */
  colors?: string[];
}

const DEFAULT_COLORS = [
  "hsl(var(--primary))",
  "hsl(199 89% 60%)",
  "hsl(160 84% 45%)",
  "hsl(38 92% 55%)",
  "hsl(var(--foreground))",
];

function seedRand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

interface Piece {
  id: number;
  x: number;
  y: number;
  rotate: number;
  size: number;
  color: string;
  round: boolean;
  duration: number;
}

/** A burst of token-colored confetti from the wrapped element whenever fireKey changes. */
const ConfettiBurst = React.forwardRef<HTMLDivElement, ConfettiBurstProps>(
  ({ fireKey, count = 24, colors = DEFAULT_COLORS, className, children, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [pieces, setPieces] = React.useState<Piece[]>([]);
    const first = React.useRef(true);
    const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    React.useEffect(() => {
      if (first.current) {
        first.current = false;
        return;
      }
      if (reduce) return;
      const rand = seedRand(count * 331 + String(fireKey).length * 17 + 5);
      const burst: Piece[] = Array.from({ length: count }, (_, i) => {
        const angle = rand() * Math.PI * 2;
        const dist = 60 + rand() * 110;
        return {
          id: i,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist - 40,
          rotate: (rand() - 0.5) * 540,
          size: 5 + rand() * 6,
          color: colors[Math.floor(rand() * colors.length)],
          round: rand() > 0.5,
          duration: 0.9 + rand() * 0.5,
        };
      });
      setPieces(burst);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setPieces([]), 1600);
      return () => {
        if (timer.current) clearTimeout(timer.current);
      };
    }, [fireKey, count, colors, reduce]);

    return (
      <div ref={ref} className={cn("relative inline-block", className)} {...props}>
        {children}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
          <AnimatePresence>
            {pieces.map((p) => (
              <motion.span
                key={p.id}
                className="absolute left-1/2 top-1/2"
                style={{
                  width: p.size,
                  height: p.round ? p.size : p.size * 0.5,
                  background: p.color,
                  borderRadius: p.round ? "50%" : 1,
                }}
                initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                animate={{ x: p.x, y: p.y + 80, rotate: p.rotate, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: p.duration, ease: "easeOut" }}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    );
  }
);
ConfettiBurst.displayName = "ConfettiBurst";

export { ConfettiBurst };
