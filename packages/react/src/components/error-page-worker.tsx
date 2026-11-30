"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ErrorPagePropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  code?: string;
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
  homeHref?: string;
  homeLabel?: string;
}

/** Generic error page (500-style), companion to NotFoundPage. */
export const ErrorPageWorker = React.forwardRef<HTMLDivElement, ErrorPagePropsWorker>(function ErrorPageWorker(
  { className, code = "500", title = "Something went wrong", message = "An unexpected error occurred. Please try again.", onRetry, retryLabel = "Try again", homeHref = "/", homeLabel = "Back to home", ...props }, ref
) {
  return (
    <div ref={ref} role="alert" className={cn("flex min-h-[420px] w-full flex-col items-center justify-center px-6 text-center", className)} {...props}>
      <span className="flex size-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive" aria-hidden>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-8">
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><path d="M12 9v4" /><path d="M12 17h.01" />
        </svg>
      </span>
      <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-destructive tabular-nums">{code}</p>
      <h1 className="mt-1 text-xl font-semibold text-foreground">{title}</h1>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">{message}</p>
      <div className="mt-6 flex items-center gap-3">
        {onRetry && (
          <button type="button" onClick={onRetry} className={cn("rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
            {retryLabel}
          </button>
        )}
        <a href={homeHref} className={cn("rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
          {homeLabel}
        </a>
      </div>
    </div>
  );
});
