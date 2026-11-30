"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { assignRef, useInViewOnce } from "../lib/use-in-view-once";

export interface MaskRevealTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text revealed by the wipe. */
  text?: string;
}

/** A clip-path wipe reveals the words left to right when they become visible. */
const MaskRevealText = React.forwardRef<HTMLSpanElement, MaskRevealTextProps>(
  ({ text = "Revealed with a single wipe", className, ...props }, ref) => {
    const { ref: inViewRef, seen } = useInViewOnce<HTMLSpanElement>();
    return (
      <span
        ref={(el) => {
          inViewRef.current = el;
          assignRef(ref, el);
        }}
        className={cn(
          "inline-block [transition:clip-path_0.9s_cubic-bezier(0.77,0,0.175,1)_0.1s]",
          "motion-reduce:[clip-path:inset(0_0_0_0)] motion-reduce:transition-none",
          seen ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_100%_0_0)]",
          className
        )}
        {...props}
      >
        {text}
      </span>
    );
  }
);
MaskRevealText.displayName = "MaskRevealText";

export { MaskRevealText };
