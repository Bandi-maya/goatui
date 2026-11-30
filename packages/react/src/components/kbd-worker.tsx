"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KbdPropsWorker extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

/** Keyboard key hint (docs UI). */
export const KbdWorker = React.forwardRef<HTMLElement, KbdPropsWorker>(function KbdWorker({ className, children, ...props }, ref) {
  return (
    <kbd
      ref={ref}
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded border border-border bg-muted px-1 font-sans text-[11px] font-medium text-muted-foreground shadow-[0_1px_0_0_var(--border)]",
        className
      )}
      {...props}
    >
      {children}
    </kbd>
  );
});
