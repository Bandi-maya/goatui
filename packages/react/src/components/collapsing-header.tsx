"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CollapsingHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: string;
  /** Collapsed to the small inline title. */
  collapsed?: boolean;
  action?: React.ReactNode;
}

/** Large title collapsing header: iOS-style large title that shrinks on scroll. */
export const CollapsingHeader = React.forwardRef<HTMLElement, CollapsingHeaderProps>(function CollapsingHeader(
  { className, title, collapsed = false, action, ...props }, ref
) {
  return (
    <header ref={ref} className={cn("w-full max-w-md border-b border-border bg-card px-4", className)} {...props}>
      <div className="flex h-11 items-center justify-between gap-2">
        <p
          aria-hidden={!collapsed}
          className={cn(
            "text-sm font-semibold text-foreground transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none",
            collapsed ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
          )}
        >
          {title}
        </p>
        {action}
      </div>
      <p
        aria-hidden={collapsed}
        className={cn(
          "overflow-hidden text-2xl font-bold text-foreground transition-[max-height,opacity] duration-300 ease-out motion-reduce:transition-none",
          collapsed ? "max-h-0 opacity-0" : "max-h-12 pb-2 opacity-100"
        )}
      >
        {title}
      </p>
    </header>
  );
});
