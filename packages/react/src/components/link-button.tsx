"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowIcon } from "../lib/bff-shared";

export interface LinkButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Adds an arrow that slides in the chosen direction on hover. */
  arrow?: "none" | "back" | "forward";
}

/** A quiet text button for secondary actions such as Back, Skip or Sign out. */
const LinkButton = React.forwardRef<HTMLButtonElement, LinkButtonProps>(({ arrow = "none", className, children, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    className={cn(
      "group inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
      className
    )}
    {...props}
  >
    {arrow === "back" && <ArrowIcon dir="left" className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5 motion-reduce:transition-none" />}
    {children}
    {arrow === "forward" && <ArrowIcon className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" />}
  </button>
));
LinkButton.displayName = "LinkButton";
export { LinkButton };
