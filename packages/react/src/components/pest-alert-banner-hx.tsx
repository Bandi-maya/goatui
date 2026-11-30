"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PestAlertBannerPropsHx extends Base {
  pest: string;
  plant: string;
  /** What to do, one short line. */
  advice?: string;
  onDismiss?: () => void;
  onAction?: () => void;
  actionLabel?: string;
}

/** Banner for a pest found on a plant, with advice and optional action. Read out as an alert. */
export const PestAlertBannerHx = React.forwardRef<HTMLDivElement, PestAlertBannerPropsHx>(({ pest, plant, advice, onDismiss, onAction, actionLabel = "Treat", className, label, ...props }, ref) => (
  <div ref={ref} role="alert" className={cn("box-border flex w-full max-w-lg items-start gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden className="mt-0.5 shrink-0 fill-none stroke-destructive" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l9.5 17h-19L12 3z" /><path d="M12 10v4M12 17.5v.01" /></svg>
    <div className="w-0 min-w-0 flex-1"><p className="m-0 text-sm font-semibold text-foreground">{label ?? `${pest} on ${plant}`}</p>{advice && <p className="m-0 mt-0.5 text-xs text-muted-foreground">{advice}</p>}{onAction && <button type="button" onClick={onAction} className="mt-2 h-8 rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{actionLabel}</button>}</div>
    {onDismiss && <button type="button" onClick={onDismiss} aria-label="Dismiss alert" className="grid h-8 w-8 shrink-0 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground hover:bg-muted active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{"\u00d7"}</button>}
  </div>
));
PestAlertBannerHx.displayName = "PestAlertBannerHx";
