"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface AuthorBylineProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  name: string;
  /** e.g. "Staff writer" or a date line. */
  meta?: string;
  following?: boolean;
  defaultFollowing?: boolean;
  onFollowingChange?: (following: boolean) => void;
}

/** Author byline: initials avatar, name, meta and a follow toggle. */
const AuthorByline = React.forwardRef<HTMLElement, AuthorBylineProps>(
  ({ className, "aria-label": ariaLabel, name, meta, following, defaultFollowing = false, onFollowingChange, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultFollowing);
    const on = following ?? inner;
    const initials = name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]!.toUpperCase())
      .join("");
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto flex max-w-md items-center gap-3 px-4 py-6 sm:px-6">
          <span aria-hidden className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            {initials}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground">{name}</p>
            {meta && <p className="truncate text-xs text-muted-foreground">{meta}</p>}
          </div>
          <button
            type="button"
            aria-pressed={on}
            onClick={() => {
              if (following === undefined) setInner(!on);
              onFollowingChange?.(!on);
            }}
            className={cn(
              "inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              on ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground hover:opacity-90"
            )}
          >
            {on && <IconCheck size={14} />}
            {on ? "Following" : "Follow"}
          </button>
        </div>
      </section>
    );
  }
);
AuthorByline.displayName = "AuthorByline";

export { AuthorByline };
