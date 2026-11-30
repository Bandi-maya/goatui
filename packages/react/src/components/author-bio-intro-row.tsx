"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface AuthorBioIntroRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  author?: string;
  bio?: string;
  badge?: string;
}

/** Author bio intro row: the author name, a one line bio and a badge for their standing. */
export const AuthorBioIntroRow = React.forwardRef<HTMLDivElement, AuthorBioIntroRowProps>(function AuthorBioIntroRow(
  { className, author = "Meera Lakshman", bio = "Writes coastal mysteries and teaches creative writing in Mysuru.", badge = "Debut", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{author}</p>
        <p className="break-words text-xs text-muted-foreground">{bio}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", "border-primary/40 bg-primary/10 text-primary")}>{badge}</span>
    </div>
  );
});
