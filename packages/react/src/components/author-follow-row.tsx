"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable, InitialsAvatar } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface AuthorFollowRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  author?: string;
  booksCount?: number;
  latest?: string;
  following?: boolean;
  defaultFollowing?: boolean;
  onFollowingChange?: (following: boolean) => void;
}

/** Author follow row: author, catalog size, latest release, follow toggle. */
export const AuthorFollowRow = React.forwardRef<HTMLDivElement, AuthorFollowRowProps>(function AuthorFollowRow(
  { className, author = "Patrick Rothfuss", booksCount = 4, latest = "The Wise Man's Fear", following, defaultFollowing = false, onFollowingChange, ...props }, ref
) {
  const [isFollowing, setFollowing] = useControllable<boolean | undefined>(following, defaultFollowing, (v) => v !== undefined && onFollowingChange?.(v));
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <InitialsAvatar name={author} size={36} className="shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{author}</p>
        <p className="break-words text-xs text-muted-foreground">{booksCount} books &middot; latest: {latest}</p>
      </div>
      <button
        type="button"
        aria-pressed={isFollowing}
        onClick={() => setFollowing(!isFollowing)}
        className={cn(
          "shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
          isFollowing ? "border border-border bg-background text-foreground hover:bg-muted" : "bg-primary text-primary-foreground hover:bg-primary/90",
          FOCUS_RING
        )}
      >
        {isFollowing ? "Following" : "Follow"}
      </button>
    </div>
  );
});
