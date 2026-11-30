"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";

const alertVariants = cva("relative flex w-full gap-3 rounded-xl border p-4 text-sm", {
  variants: {
    variant: {
      default: "border-border bg-card text-card-foreground",
      info: "border-primary/30 bg-primary/10 text-foreground",
      success: "border-success/30 bg-success/10 text-foreground",
      warning: "border-warning/30 bg-warning/10 text-foreground",
      destructive: "border-destructive/30 bg-destructive/10 text-foreground",
    },
  },
  defaultVariants: { variant: "default" },
});

export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">, VariantProps<typeof alertVariants> {
  title?: React.ReactNode;
  icon?: React.ReactNode;
  /** Shows a close button. Called when it is pressed; the alert hides itself unless `open` is controlled. */
  onDismiss?: () => void;
  dismissible?: boolean;
  /** Controlled visibility. */
  open?: boolean;
  /** Right-aligned slot, usually a Button. */
  action?: React.ReactNode;
}

/** Inline message. Destructive and warning use role="alert"; the rest use role="status". */
const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ variant, title, icon, onDismiss, dismissible, open, action, className, children, ...props }, ref) => {
    const [hidden, setHidden] = React.useState(false);
    const visible = open ?? !hidden;
    if (!visible) return null;
    const urgent = variant === "destructive" || variant === "warning";
    return (
      <div ref={ref} role={urgent ? "alert" : "status"} data-variant={variant ?? "default"} className={cn(alertVariants({ variant }), className)} {...props}>
        {icon && <span aria-hidden className="mt-0.5 shrink-0">{icon}</span>}
        <div className="min-w-0 flex-1">
          {title && <p className="font-semibold leading-snug">{title}</p>}
          {children && <div className={cn("text-xs text-muted-foreground", title && "mt-0.5")}>{children}</div>}
        </div>
        {action && <div className="shrink-0 self-center">{action}</div>}
        {(dismissible || onDismiss) && (
          <button
            type="button"
            aria-label="Dismiss"
            onClick={() => {
              if (open === undefined) setHidden(true);
              onDismiss?.();
            }}
            className="-mr-1 -mt-1 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <XIcon className="size-4" />
          </button>
        )}
      </div>
    );
  }
);
Alert.displayName = "Alert";

export { Alert, alertVariants };
