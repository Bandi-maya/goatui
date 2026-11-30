"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { XIcon, ArrowUpRightIcon } from "../lib/icons";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface AnnouncementBarProps extends Omit<LoaderBaseProps, "children"> {
  /** Short badge text, such as "New". */
  tag?: string;
  message: string;
  link?: { label: string; href: string };
  /** Shows a close button when provided. */
  onDismiss?: () => void;
}

/** Slim top-of-page announcement with a tag, message, link and close. */
export const AnnouncementBar = React.forwardRef<HTMLDivElement, AnnouncementBarProps>(
  ({ tag, message, link, onDismiss, className, label = "Announcement", ...props }, ref) => (
    <div ref={ref} role="region" aria-label={label} className={cn("box-border flex w-full items-center gap-3 rounded-lg bg-primary px-3 py-2 text-primary-foreground", className)} {...props}>
      <span className="flex min-w-0 flex-1 flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm">
        {tag && <span className="rounded-full bg-primary-foreground/20 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide">{tag}</span>}
        <span>{message}</span>
        {link && (
          <a href={link.href} className="inline-flex text-primary-foreground items-center gap-1 font-semibold underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground">
            {link.label}
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>
        )}
      </span>
      {onDismiss && (
        <button type="button" aria-label="Dismiss announcement" onClick={onDismiss} className="grid h-6 w-6 shrink-0 appearance-none place-items-center rounded-md border-0 bg-transparent p-0 text-primary-foreground transition-transform active:scale-90 hover:bg-primary-foreground/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground motion-reduce:active:scale-100">
          <XIcon className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  ),
);
AnnouncementBar.displayName = "AnnouncementBar";
