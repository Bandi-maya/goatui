import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const statusBadgeVariants = cva("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium", {
  variants: {
    status: {
      neutral: "border-border bg-muted text-muted-foreground",
      success: "border-success/30 bg-success/10 text-success",
      warning: "border-warning/30 bg-warning/10 text-warning",
      danger: "border-destructive/30 bg-destructive/10 text-destructive",
      info: "border-primary/30 bg-primary/10 text-primary",
    },
  },
  defaultVariants: { status: "neutral" },
});

const dotColor = { neutral: "bg-muted-foreground", success: "bg-success", warning: "bg-warning", danger: "bg-destructive", info: "bg-primary" } as const;

export interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof statusBadgeVariants> {
  /** Pulse the dot, e.g. for a live or in-progress state. */
  pulse?: boolean;
  /** Hide the dot. */
  hideDot?: boolean;
}

/** Pill with a status dot. The text carries the meaning; colour only reinforces it. */
const StatusBadge = React.forwardRef<HTMLSpanElement, StatusBadgeProps>(({ status, pulse = false, hideDot = false, className, children, ...props }, ref) => (
  <span ref={ref} className={cn(statusBadgeVariants({ status }), className)} {...props}>
    {!hideDot && <span data-dot className={cn("size-1.5 rounded-full", dotColor[status ?? "neutral"], pulse && "animate-pulse motion-reduce:animate-none")} />}
    {children}
  </span>
));
StatusBadge.displayName = "StatusBadge";

export { StatusBadge, statusBadgeVariants };
