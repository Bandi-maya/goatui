import * as React from "react";
import { cn } from "../lib/utils";

export interface VisuallyHiddenProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Show the content while it has focus, for skip links. The child must be focusable. */
  focusable?: boolean;
}

/** Hides content visually but keeps it for screen readers. */
export const VisuallyHidden = React.forwardRef<HTMLSpanElement, VisuallyHiddenProps>(({ focusable = false, className, ...props }, ref) => (
  <span ref={ref} className={cn(focusable ? "sr-only focus-within:not-sr-only" : "sr-only", className)} {...props} />
));
VisuallyHidden.displayName = "VisuallyHidden";
