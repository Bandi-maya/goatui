"use client";

import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import { cn } from "../lib/utils";

export interface KaraokeWordsProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Sentence whose words brighten one by one. */
  text?: string;
  /** Milliseconds per word. Default 340. */
  stepMs?: number;
}

/** Words brighten one by one like a read-along, then restart. */
const KaraokeWords = React.forwardRef<HTMLSpanElement, KaraokeWordsProps>(
  ({ text = "Read along as each word lights up in turn", stepMs = 340, className, ...props }, ref) => {
    const words = useMemo(() => text.split(" "), [text]);
    const [i, setI] = useState(0);
    useEffect(() => {
      const t = setInterval(() => setI((v) => (v + 1) % (words.length + 8)), stepMs);
      return () => clearInterval(t);
    }, [words.length, stepMs]);
    return (
      <span ref={ref} aria-label={text} className={cn("inline-block", className)} {...props}>
        {words.map((w, k) => (
          <span
            key={k}
            aria-hidden
            className={cn(
              "transition-colors duration-[240ms]",
              k < i ? "text-foreground" : "text-muted-foreground/55"
            )}
          >
            {w}{" "}
          </span>
        ))}
      </span>
    );
  }
);
KaraokeWords.displayName = "KaraokeWords";

export { KaraokeWords };
