"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GradientBorderButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Fill the middle with the gradient instead of keeping a card face. */
  solid?: boolean;
  children?: React.ReactNode;
}

const GRADIENT =
  "hsl(var(--primary))";

/** A button ringed by a theme gradient that slowly slides on hover. Never purple. */
const GradientBorderButton = React.forwardRef<HTMLButtonElement, GradientBorderButtonProps>(
  ({ solid = false, className, children = "Continue", ...props }, ref) => (
    <span
      className="inline-block rounded-md p-px transition-transform duration-150 hover:-translate-y-px active:translate-y-px"
      style={{ backgroundColor: GRADIENT, backgroundSize: "220% 220%" }}
    >
      <button
        ref={ref}
        type="button"
        className={cn(
          "block rounded-[5px] px-6 py-2.5 text-sm font-semibold transition-colors duration-300",
          solid ? "text-primary-foreground" : "bg-card text-card-foreground hover:bg-transparent hover:text-primary-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          className
        )}
        style={solid ? { backgroundColor: GRADIENT, backgroundSize: "220% 220%" } : undefined}
        {...props}
      >
        {children}
      </button>
    </span>
  )
);
GradientBorderButton.displayName = "GradientBorderButton";

export { GradientBorderButton };
