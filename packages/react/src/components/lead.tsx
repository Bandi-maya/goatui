import * as React from "react";
import { cn } from "../lib/utils";

/** Standfirst paragraph: larger, muted intro text for the top of an article. */
export const Lead = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-xl leading-8 text-muted-foreground", className)} {...props} />
));
Lead.displayName = "Lead";
