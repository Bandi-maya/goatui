"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { SkipIcon } from "../lib/bff-shared";

export interface SkipButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  direction?: "prev" | "next";
}

/** Previous or next track button. The icon nudges in its direction on press. */
const SkipButton = React.forwardRef<HTMLButtonElement, SkipButtonProps>(({ direction = "next", className, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    aria-label={direction === "next" ? "Next" : "Previous"}
    className={cn(
      "group grid h-11 w-11 place-items-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40",
      className
    )}
    {...props}
  >
    <SkipIcon
      dir={direction}
      className={cn(
        "h-5 w-5 transition-transform duration-150 motion-reduce:transition-none",
        direction === "next" ? "group-active:translate-x-1" : "group-active:-translate-x-1"
      )}
    />
  </button>
));
SkipButton.displayName = "SkipButton";
export { SkipButton };
