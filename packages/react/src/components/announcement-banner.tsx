"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";

export interface AnnouncementBannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  children: React.ReactNode;
  /** Link or button shown after the message. */
  action?: React.ReactNode;
  tone?: "primary" | "muted";
  dismissible?: boolean;
  onDismiss?: () => void;
}

/** Full-width site banner. Dismissal hides it for the life of the component; persist it yourself if needed. */
const AnnouncementBanner = React.forwardRef<HTMLDivElement, AnnouncementBannerProps>(
  ({ children, action, tone = "primary", dismissible = false, onDismiss, className, ...props }, ref) => {
    const [hidden, setHidden] = React.useState(false);
    if (hidden) return null;
    return (
      <div
        ref={ref}
        role="region"
        aria-label="Announcement"
        className={cn("relative flex items-center justify-center gap-3 px-10 py-2 text-center text-xs", tone === "primary" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground", className)}
        {...props}
      >
        <span>{children}</span>
        {action && <span className="font-semibold underline underline-offset-2">{action}</span>}
        {dismissible && (
          <button
            type="button"
            aria-label="Dismiss announcement"
            onClick={() => {
              setHidden(true);
              onDismiss?.();
            }}
            className="absolute right-1 top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md opacity-80 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <XIcon className="size-4" />
          </button>
        )}
      </div>
    );
  }
);
AnnouncementBanner.displayName = "AnnouncementBanner";

export { AnnouncementBanner };
