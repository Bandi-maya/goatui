"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface TypewriterTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text typed character by character. */
  text: string;
  /** Milliseconds per character. */
  typeMs?: number;
  /** Pause after the full line before restarting (ms). */
  pauseMs?: number;
  /** Restart after the pause; false types once and stops. */
  loop?: boolean;
  /** Optional prompt shown before the text, e.g. "$". */
  prompt?: string;
  /** Render as inline code styling. */
  code?: boolean;
}

/** Types itself with a blinking caret; pauses, deletes, loops. */
const TypewriterText = React.forwardRef<HTMLSpanElement, TypewriterTextProps>(
  ({ text, typeMs = 55, pauseMs = 2600, loop = true, prompt, code = false, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [n, setN] = React.useState(0);

    React.useEffect(() => {
      if (reduce) {
        setN(text.length);
        return;
      }
      let pos = 0;
      let timer: ReturnType<typeof setTimeout>;
      const tick = () => {
        pos += 1;
        setN(pos);
        if (pos < text.length) {
          timer = setTimeout(tick, typeMs);
        } else if (loop) {
          timer = setTimeout(() => {
            pos = 0;
            setN(0);
            timer = setTimeout(tick, 500);
          }, pauseMs);
        }
      };
      timer = setTimeout(tick, 500);
      return () => clearTimeout(timer);
    }, [text, typeMs, pauseMs, loop, reduce]);

    const Tag = (code ? "code" : "span") as "span";
    return (
      <span ref={ref} className={cn("text-foreground", className)} aria-label={text} {...props}>
        <Tag className={code ? "rounded-md border border-border bg-muted/50 px-2 py-1 font-mono text-sm" : undefined}>
          {prompt ? <span className="mr-1.5 font-semibold text-primary">{prompt}</span> : null}
          <span aria-hidden="true">{text.slice(0, n)}</span>
          <motion.span
            aria-hidden="true"
            className="ml-0.5 inline-block h-[1em] w-[2px] bg-primary align-[-0.12em]"
            animate={reduce ? {} : { opacity: [1, 1, 0, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
          />
        </Tag>
      </span>
    );
  }
);
TypewriterText.displayName = "TypewriterText";

export { TypewriterText };
