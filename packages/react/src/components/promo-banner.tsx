"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { XSmallIcon, useControllable } from "../lib/select-shared";

export interface PromoBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  badge?: React.ReactNode;
  children?: React.ReactNode;
  /** Link rendered after the message. */
  actionLabel?: string;
  actionHref?: string;
  shown?: boolean;
  defaultShown?: boolean;
  onShownChange?: (shown: boolean) => void;
}

/** Migration of gallery prim.CtaAnnouncement: in-content promo banner with collapse-on-dismiss animation. */
export const PromoBanner = React.forwardRef<HTMLDivElement, PromoBannerProps>(function PromoBanner(
  { className, badge = "New:", children, actionLabel, actionHref = "#", shown, defaultShown = true, onShownChange, ...props }, ref
) {
  const [open, setOpen] = useControllable<boolean>(shown, defaultShown, onShownChange);
  return (
    <div
      ref={ref}
      className={cn("grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none", className)}
      style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}
      aria-hidden={!open}
      {...props}
    >
      <div className="overflow-hidden">
        <div className="flex items-start gap-2 rounded-md bg-secondary p-3 text-secondary-foreground sm:items-center sm:gap-4 sm:p-4">
          <p className="min-w-0 flex-1 text-sm break-words">
            <span className="font-medium">{badge}</span> {children}
            {actionLabel && (
              <> <a href={actionHref} className={cn("font-medium underline underline-offset-2", FOCUS_RING)}>{actionLabel}</a></>
            )}
          </p>
          <button
            type="button"
            aria-label="Dismiss announcement"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className={cn("grid size-10 shrink-0 place-items-center rounded-lg transition-colors hover:bg-muted", FOCUS_RING)}
          >
            <XSmallIcon />
          </button>
        </div>
      </div>
    </div>
  );
});
