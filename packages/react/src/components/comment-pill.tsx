"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CommentJumpPillProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label"?: string;
  count: number;
  /** Anchor target, e.g. "#comments". */
  href?: string;
  onJump?: () => void;
}

const IconComment = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z" />
  </svg>
);

/** Comment count jump pill: floats the reader to the discussion. */
const CommentJumpPill = React.forwardRef<HTMLElement, CommentJumpPillProps>(
  ({ className, "aria-label": ariaLabel, count, href, onJump, ...props }, ref) => {
    const label = ariaLabel ?? `Jump to ${count} comment${count === 1 ? "" : "s"}`;
    const cls = cn(
      "inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      className
    );
    const inner = (
      <>
        <IconComment />
        <span className="tabular-nums">{count}</span>
        <span className="text-muted-foreground">{count === 1 ? "comment" : "comments"}</span>
      </>
    );
    return (
      <section ref={ref} aria-label="Comments" className="w-full" {...props}>
        <div className="mx-auto max-w-md px-4 py-6 sm:px-6">
          {href ? (
            <a href={href} aria-label={label} onClick={onJump} className={cls}>
              {inner}
            </a>
          ) : (
            <button type="button" aria-label={label} onClick={onJump} className={cls}>
              {inner}
            </button>
          )}
        </div>
      </section>
    );
  }
);
CommentJumpPill.displayName = "CommentJumpPill";

export { CommentJumpPill };
