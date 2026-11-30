"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface CodeTyperProps extends React.HTMLAttributes<HTMLElement> {
  /** Command line that types itself. */
  code?: string;
  /** Milliseconds per keystroke. Default 55. */
  speed?: number;
  /** Pause in ms after the line completes before it restarts. Default 2600. */
  pause?: number;
}

/** A mono command line types itself, pauses, wipes and starts over. */
const CodeTyper = React.forwardRef<HTMLElement, CodeTyperProps>(
  ({ code = "npx goatui add button", speed = 55, pause = 2600, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [n, setN] = useState(0);
    useEffect(() => {
      if (reduce) {
        setN(code.length);
        return;
      }
      let pos = 0;
      let timer: ReturnType<typeof setTimeout>;
      const tick = () => {
        pos += 1;
        setN(pos);
        if (pos < code.length) timer = setTimeout(tick, speed);
        else
          timer = setTimeout(() => {
            pos = 0;
            setN(0);
            timer = setTimeout(tick, 500);
          }, pause);
      };
      timer = setTimeout(tick, 500);
      return () => clearTimeout(timer);
    }, [code, speed, pause, reduce]);
    return (
      <code
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card px-4 py-3 font-mono text-[0.78em] font-medium text-foreground",
          className
        )}
        {...props}
      >
        <span className="text-primary">$</span> {code.slice(0, n)}
        <span
          aria-hidden
          className="ml-0.5 inline-block h-[1em] w-[2px] bg-primary align-[-0.12em] animate-tx-caret motion-reduce:animate-none"
        />
      </code>
    );
  }
);
CodeTyper.displayName = "CodeTyper";

export { CodeTyper };
