"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { XSmallIcon } from "../lib/select-shared";
import { useControllable } from "../lib/select-shared";

export interface AnnouncementBarPropsWorker extends React.HTMLAttributes<HTMLDivElement> {
  /** Message content; may include a link. */
  children?: React.ReactNode;
  /** Show a dismiss button. */
  dismissible?: boolean;
  shown?: boolean;
  defaultShown?: boolean;
  onShownChange?: (shown: boolean) => void;
}

/** Migration of gallery banner-1 (goat-blocks): slim top announcement bar, optional dismiss. */
export const AnnouncementBarWorker = React.forwardRef<HTMLDivElement, AnnouncementBarPropsWorker>(function AnnouncementBarWorker(
  { className, children, dismissible = false, shown, defaultShown = true, onShownChange, ...props }, ref
) {
  const [open, setOpen] = useControllable<boolean>(shown, defaultShown, onShownChange);
  if (!open) return null;
  return (
    <div ref={ref} role="region" aria-label="Announcement" className={cn("border-b border-border bg-muted px-4 py-2 text-foreground", className)} {...props}>
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
        <p className="min-w-0 text-center text-sm font-medium break-words">{children}</p>
        {dismissible && (
          <button
            type="button"
            aria-label="Dismiss announcement"
            onClick={() => setOpen(false)}
            className={cn("grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-background hover:text-foreground", FOCUS_RING)}
          >
            <XSmallIcon />
          </button>
        )}
      </div>
    </div>
  );
});
