"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InkSheenButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual weight of the button. */
  tone?: "solid" | "outline";
}

/** A solid button with a light sheen that sweeps across on hover and focus. */
const InkSheenButton = React.forwardRef<HTMLButtonElement, InkSheenButtonProps>(
  ({ tone = "solid", className, children, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      data-tone={tone}
      className={cn(
        "group relative inline-flex min-h-11 items-center justify-center overflow-hidden rounded-xl px-5 text-sm font-medium transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
        tone === "solid" ? "bg-primary text-primary-foreground" : "border border-border bg-background text-foreground",
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden
        className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 opacity-0 transition-all duration-500 ease-out group-hover:left-[130%] group-hover:opacity-100 group-focus-visible:left-[130%] group-focus-visible:opacity-100 motion-reduce:transition-none"
      />
    </button>
  )
);
InkSheenButton.displayName = "InkSheenButton";
export { InkSheenButton };
