"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface EditLockBannerProps extends Omit<LoaderBaseProps, "children"> {
  /** Person who holds the lock. */
  lockedBy: string;
  /** Text such as "since 2:14 PM". */
  since?: string;
  /** True when the current user holds the lock. */
  mine?: boolean;
  onRequestAccess?: () => void;
  onRelease?: () => void;
}

/** Banner for a locked document. Shows Request access for others and Release for the owner. */
export const EditLockBanner = React.forwardRef<HTMLDivElement, EditLockBannerProps>(({ lockedBy, since, mine, onRequestAccess, onRelease, className, label, ...props }, ref) => (
  <div ref={ref} role="status" aria-label={label} className={cn("box-border flex w-full items-center gap-3 rounded-lg border border-border bg-warning/15 px-3 py-2 text-xs text-foreground", className)} {...props}>
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
    <span className="min-w-0 flex-1">{mine ? "You are editing. Others can only view." : <><strong className="font-semibold">{lockedBy}</strong> is editing{since ? ` ${since}` : ""}. You can view only.</>}</span>
    {mine ? onRelease && <button type="button" onClick={onRelease} className="h-7 appearance-none rounded-md border border-border bg-transparent px-2 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Release lock</button> : onRequestAccess && <button type="button" onClick={onRequestAccess} className="h-7 appearance-none rounded-md border border-border bg-transparent px-2 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Request access</button>}
  </div>
));
EditLockBanner.displayName = "EditLockBanner";
