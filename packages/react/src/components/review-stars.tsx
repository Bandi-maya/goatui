import * as React from "react";
import { cn } from "../lib/utils";
import { StarIcon } from "./trust-icons";

/** Five stars with a fractional fill. Decorative: pair with text or an aria-label. */
export function StarsDisplay({ value, className, size = "h-4 w-4" }: { value: number; className?: string; size?: string }) {
  return (
    <span aria-hidden className={cn("inline-flex gap-0.5", className)}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.min(Math.max(value - i, 0), 1);
        return (
          <span key={i} className={cn("relative inline-block", size)}>
            <StarIcon className="absolute inset-0 h-full w-full text-muted-foreground/30" />
            <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: fill * 100 + "%" }}><StarIcon className={cn("text-amber-400", size)} /></span>
          </span>
        );
      })}
    </span>
  );
}
