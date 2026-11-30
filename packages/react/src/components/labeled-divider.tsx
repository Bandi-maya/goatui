import * as React from "react";
import { cn } from "../lib/utils";

export interface LabeledDividerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Text in the line, such as "or". The separator takes it as its name. */
  label: string;
  align?: "start" | "center" | "end";
}

/** Horizontal divider with a label in the line. */
export const LabeledDivider = React.forwardRef<HTMLDivElement, LabeledDividerProps>(({ label, align = "center", className, ...props }, ref) => (
  <div ref={ref} role="separator" aria-orientation="horizontal" aria-label={label} className={cn("flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-muted-foreground", className)} {...props}>
    <span aria-hidden="true" className={cn("h-px bg-border", align === "start" ? "w-4" : "flex-1")} />
    <span aria-hidden="true">{label}</span>
    <span aria-hidden="true" className={cn("h-px bg-border", align === "end" ? "w-4" : "flex-1")} />
  </div>
));
LabeledDivider.displayName = "LabeledDivider";
