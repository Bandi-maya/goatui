"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoverScrambleProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text that scrambles while pointed at. */
  text: string;
  /** Glyph pool used for the scramble. */
  chars?: string;
  /** Milliseconds between scramble ticks. */
  speed?: number;
}

const DEFAULT_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&";

/** Text scrambles when the pointer lands on it and settles left to right. A tap triggers it on touch. */
const HoverScramble = React.forwardRef<HTMLSpanElement, HoverScrambleProps>(
  ({ text, chars = DEFAULT_CHARS, speed = 40, className, onPointerEnter, ...props }, ref) => {
    const [display, setDisplay] = React.useState(text);
    const timer = React.useRef<ReturnType<typeof setInterval> | null>(null);
    const reduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    React.useEffect(() => setDisplay(text), [text]);
    React.useEffect(
      () => () => {
        if (timer.current) clearInterval(timer.current);
      },
      []
    );

    const start = (e: React.PointerEvent<HTMLSpanElement>) => {
      onPointerEnter?.(e);
      if (reduced || timer.current) return;
      let tick = 0;
      const settlePer = 2; // characters settle every n ticks
      timer.current = setInterval(() => {
        tick += 1;
        const settled = Math.floor(tick / settlePer);
        if (settled >= text.length) {
          if (timer.current) clearInterval(timer.current);
          timer.current = null;
          setDisplay(text);
          return;
        }
        setDisplay(
          text
            .split("")
            .map((c, i) => {
              if (i < settled || c === " ") return c;
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );
      }, speed);
    };

    return (
      <span
        ref={ref}
        className={cn("font-mono", className)}
        aria-label={text}
        onPointerEnter={start}
        {...props}
      >
        <span aria-hidden="true">{display}</span>
      </span>
    );
  }
);
HoverScramble.displayName = "HoverScramble";

export { HoverScramble };
