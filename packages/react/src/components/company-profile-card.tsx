"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Initials, cardShell, pillButton, useControllable } from "../lib/jobs-utils";

export interface CompanyProfileCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  name: string;
  tagline?: string;
  location?: string;
  size?: string;
  rating?: number;
  tags?: readonly string[];
  openRoles?: number;
  following?: boolean;
  defaultFollowing?: boolean;
  onFollowingChange?: (following: boolean) => void;
  onViewJobs?: () => void;
}

/** A company summary with follow and a link to open roles. */
const CompanyProfileCard = React.forwardRef<HTMLDivElement, CompanyProfileCardProps>(({ name, tagline, location, size, rating, tags = [], openRoles, following, defaultFollowing = false, onFollowingChange, onViewJobs, className, ...props }, ref) => {
  const [f, setF] = useControllable(following, defaultFollowing, onFollowingChange);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[380px]", className)} {...props}>
      <div className="flex items-start gap-3">
        <Initials name={name} className="size-14 rounded-xl text-base" />
        <div className="min-w-0 flex-1">
          <strong className="block leading-tight">{name}</strong>
          {tagline ? <span className="text-xs text-muted-foreground">{tagline}</span> : null}
        </div>
        {rating !== undefined ? <span aria-label={`Rated ${rating} out of 5`} className="text-sm font-semibold tabular-nums">★ {rating.toFixed(1)}</span> : null}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{[location, size].filter(Boolean).join(" · ")}</p>
      {tags.length ? (
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {tags.map((t) => <li key={t} className="rounded bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground">{t}</li>)}
        </ul>
      ) : null}
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={onViewJobs} className={cn(pillButton, "flex-1 bg-foreground text-background")}>{openRoles !== undefined ? `${openRoles} open role${openRoles === 1 ? "" : "s"}` : "View jobs"}</button>
        <button type="button" aria-pressed={f} onClick={() => setF(!f)} className={cn(pillButton, "border border-border")}>{f ? "Following" : "Follow"}</button>
      </div>
    </div>
  );
});
CompanyProfileCard.displayName = "CompanyProfileCard";

export { CompanyProfileCard };
