"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { cn } from "../lib/utils";

export interface FlipWordsProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Words cycled through on the X axis. */
  words?: string[];
  /** Milliseconds each word stays. Default 2000. */
  interval?: number;
}

/** Words flip over on the X axis in a loop. */
const FlipWords = React.forwardRef<HTMLSpanElement, FlipWordsProps>(
  ({ words = ["Design", "Build", "Ship", "Repeat"], interval = 2000, className, ...props }, ref) => {
    const [i, setI] = useState(0);
    useEffect(() => {
      const t = setInterval(() => setI((v) => (v + 1) % words.length), interval);
      return () => clearInterval(t);
    }, [words.length, interval]);
    return (
      <span
        ref={ref}
        key={i}
        className={cn(
          "inline-block animate-tx-flip-in text-primary [backface-visibility:hidden] [transform-origin:50%_100%] motion-reduce:animate-none",
          className
        )}
        {...props}
      >
        {words[i]}
      </span>
    );
  }
);
FlipWords.displayName = "FlipWords";

export { FlipWords };
