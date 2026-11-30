"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const DEFAULT_GLYPHS = "ABCDEFGHJKMNPQRSTUVWXYZ0123456789#%&*";

export interface ScrambleTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Final text; random glyphs settle left to right when it enters view. */
  text: string;
  /** Glyph pool for the scramble. */
  glyphs?: string;
  /** Total settle frames (~40ms each). */
  frames?: number;
  /** Replay each time it enters view instead of once. */
  replay?: boolean;
}

/** Random glyphs settle into the text left to right when scrolled into view. */
const ScrambleText = React.forwardRef<HTMLSpanElement, ScrambleTextProps>(
  ({ text, glyphs = DEFAULT_GLYPHS, frames = 26, replay = false, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const innerRef = React.useRef<HTMLSpanElement>(null);
    const inView = useInView(innerRef, { once: !replay, margin: "-10% 0px" });
    const [out, setOut] = React.useState(text);

    React.useEffect(() => {
      if (!inView) return;
      if (reduce) {
        setOut(text);
        return;
      }
      let frame = 0;
      const t = setInterval(() => {
        frame += 1;
        const settled = Math.floor((frame / frames) * text.length);
        setOut(
          text
            .split("")
            .map((c, i) => {
              if (c === " ") return " ";
              if (i < settled) return c;
              return glyphs[Math.floor(Math.random() * glyphs.length)];
            })
            .join("")
        );
        if (frame >= frames) {
          setOut(text);
          clearInterval(t);
        }
      }, 40);
      return () => clearInterval(t);
    }, [inView, text, glyphs, frames, reduce]);

    return (
      <span
        ref={ref}
        className={cn("font-semibold tracking-[0.06em] tabular-nums text-foreground", className)}
        aria-label={text}
        {...props}
      >
        <span ref={innerRef} aria-hidden="true">
          {out}
        </span>
      </span>
    );
  }
);
ScrambleText.displayName = "ScrambleText";

export { ScrambleText };
