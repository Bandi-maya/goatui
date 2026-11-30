"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { assignRef, useInViewOnce } from "../lib/use-in-view-once";

const GLYPHS = "ABCDEFGHJKMNPQRSTUVWXYZ0123456789#%&*";

export interface ScrambleTextPropsCatalog extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text that decodes from random glyphs when scrolled into view. */
  text?: string;
  /** Total decode frames. Default 26. */
  frames?: number;
  /** Milliseconds per frame. Default 40. */
  frameMs?: number;
}

/** Random glyphs settle into the final text left to right, once per view. */
const ScrambleTextCatalog = React.forwardRef<HTMLSpanElement, ScrambleTextPropsCatalog>(
  ({ text = "DECODE THE INTERFACE", frames = 26, frameMs = 40, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const { ref: inViewRef, seen } = useInViewOnce<HTMLSpanElement>();
    const [out, setOut] = useState(text);
    useEffect(() => {
      if (!seen || reduce) {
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
              return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            })
            .join("")
        );
        if (frame >= frames) {
          setOut(text);
          clearInterval(t);
        }
      }, frameMs);
      return () => clearInterval(t);
    }, [seen, reduce, text, frames, frameMs]);
    return (
      <span
        ref={(el) => {
          inViewRef.current = el;
          assignRef(ref, el);
        }}
        aria-label={text}
        className={cn("inline-block tracking-[0.06em] [font-variant-numeric:tabular-nums]", className)}
        {...props}
      >
        <span aria-hidden>{out}</span>
      </span>
    );
  }
);
ScrambleTextCatalog.displayName = "ScrambleTextCatalog";

export { ScrambleTextCatalog };
