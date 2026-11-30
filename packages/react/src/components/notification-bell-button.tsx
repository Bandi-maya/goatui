"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/bff-shared";

export interface NotificationBellButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Unread count. Zero hides the badge. */
  count?: number;
  /** Counts above this show as "max+". */
  max?: number;
}

/** Bell icon with an unread badge. The accessible name carries the count. */
const NotificationBellButton = React.forwardRef<HTMLButtonElement, NotificationBellButtonProps>(({ count = 0, max = 99, className, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    aria-label={count > 0 ? `Notifications, ${count} unread` : "Notifications"}
    className={cn(
      "relative grid h-11 w-11 place-items-center rounded-xl text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      className
    )}
    {...props}
  >
    <BellIcon className="h-5 w-5" />
    {count > 0 && (
      <span aria-hidden className="absolute right-1 top-1 grid min-w-4 place-items-center rounded-full bg-destructive px-1 text-[10px] font-semibold leading-4 text-destructive-foreground tabular-nums">
        {count > max ? `${max}+` : count}
      </span>
    )}
  </button>
));
NotificationBellButton.displayName = "NotificationBellButton";
export { NotificationBellButton };
