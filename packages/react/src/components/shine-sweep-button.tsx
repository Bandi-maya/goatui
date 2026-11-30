"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ShineSweepButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
}

/** A primary button with a sheen that sweeps across on hover, and a squash on press. */
const ShineSweepButton = React.forwardRef<HTMLButtonElement, ShineSweepButtonProps>(
  ({ className, children = "Get started", ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      className={cn(
        "group relative overflow-hidden rounded-md bg-foreground px-6 py-3 text-sm font-semibold text-background",
        "transition-all duration-150 hover:-translate-y-px active:translate-y-px active:scale-[0.955_0.92]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -left-[30%] -top-[40%] bottom-[-40%] w-[34%] -skew-x-[18deg]",
          " bg-card/30",
          "-translate-x-[140%] transition-transform duration-700 ease-[cubic-bezier(0.6,0,0.2,1)]",
          "group-hover:translate-x-[420%] motion-reduce:hidden"
        )}
      />
      {children}
    </button>
  )
);
ShineSweepButton.displayName = "ShineSweepButton";

export { ShineSweepButton };
