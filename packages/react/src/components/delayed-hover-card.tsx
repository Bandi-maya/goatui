"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DelayedHoverCardProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  openDelay?: number;
  closeDelay?: number;
  side?: "top" | "bottom";
  label?: string;
  className?: string;
}

const DelayedHoverCard = React.forwardRef<HTMLDivElement, DelayedHoverCardProps>(
  ({ trigger, children, openDelay = 300, closeDelay = 150, side = "top", label = "Preview", className }, ref) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const openTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    const clearTimers = () => {
      if (openTimer.current) clearTimeout(openTimer.current);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
    React.useEffect(() => clearTimers, []);

    const scheduleOpen = () => {
      clearTimers();
      openTimer.current = setTimeout(() => setIsOpen(true), openDelay);
    };
    const scheduleClose = () => {
      clearTimers();
      closeTimer.current = setTimeout(() => setIsOpen(false), closeDelay);
    };

    return (
      <div
        ref={ref}
        className="relative inline-block"
        onMouseEnter={scheduleOpen}
        onMouseLeave={scheduleClose}
        onFocus={scheduleOpen}
        onBlur={scheduleClose}
      >
        <span className="cursor-default text-sm text-foreground underline decoration-dotted underline-offset-4">
          {trigger}
        </span>
        {isOpen ? (
          <div
            role="dialog"
            aria-label={label}
            className={cn(
              "absolute left-1/2 z-50 w-72 -translate-x-1/2 rounded-xl border border-border bg-popover p-4 text-sm text-popover-foreground shadow-xl",
              side === "top" ? "bottom-full mb-2" : "top-full mt-2",
              className,
            )}
          >
            {children}
          </div>
        ) : null}
      </div>
    );
  },
);
DelayedHoverCard.displayName = "DelayedHoverCard";
export { DelayedHoverCard };
