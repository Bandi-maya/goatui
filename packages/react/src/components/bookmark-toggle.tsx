"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookmarkToggleProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label"?: string;
  saved?: boolean;
  defaultSaved?: boolean;
  onSavedChange?: (saved: boolean) => void;
  /** Show a text label beside the icon. */
  withLabel?: boolean;
}

const IconBookmark = ({ filled, size = 16 }: { filled: boolean; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M19 21 12 16 5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  </svg>
);

/** Bookmark save toggle: icon button with saved state; controlled + uncontrolled. */
const BookmarkToggle = React.forwardRef<HTMLElement, BookmarkToggleProps>(
  ({ className, "aria-label": ariaLabel, saved, defaultSaved = false, onSavedChange, withLabel = false, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultSaved);
    const on = saved ?? inner;
    return (
      <section ref={ref} aria-label="Bookmark" className="w-full" {...props}>
        <div className="mx-auto max-w-md px-4 py-6 sm:px-6">
          <button
            type="button"
            aria-pressed={on}
            aria-label={ariaLabel ?? (on ? "Remove bookmark" : "Save bookmark")}
            onClick={() => {
              if (saved === undefined) setInner(!on);
              onSavedChange?.(!on);
            }}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              on ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"
            )}
          >
            <IconBookmark filled={on} />
            {withLabel && (on ? "Saved" : "Save")}
            <span aria-live="polite" className="sr-only">{on ? "saved" : "not saved"}</span>
          </button>
        </div>
      </section>
    );
  }
);
BookmarkToggle.displayName = "BookmarkToggle";

export { BookmarkToggle };
