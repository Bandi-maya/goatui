"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProfileStat {
  label: string;
  value: string;
}

export interface ProfileCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  name: string;
  /** Short line under the name, for example "@handle builds things". */
  tagline?: string;
  /** Image URL. Initials are shown when it is missing. */
  avatarSrc?: string;
  stats?: readonly ProfileStat[];
  /** Controlled follow state. */
  following?: boolean;
  defaultFollowing?: boolean;
  onFollowingChange?: (following: boolean) => void;
  followLabel?: string;
  followingLabel?: string;
}

const ProfileCard = React.forwardRef<HTMLElement, ProfileCardProps>(
  (
    { name, tagline, avatarSrc, stats = [], following, defaultFollowing = false, onFollowingChange, followLabel = "Follow", followingLabel = "Following", className, ...props },
    ref
  ) => {
    const [inner, setInner] = React.useState(defaultFollowing);
    const on = following ?? inner;
    const initials = name.split(/\s+/).filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase();
    return (
      <article
        ref={ref}
        className={cn("w-full max-w-sm rounded-2xl border border-border/60 bg-background/60 p-5 backdrop-blur-xl", className)}
        {...props}
      >
        <div className="flex items-center gap-3">
          {avatarSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatarSrc} alt={name} className="size-12 rounded-full object-cover" />
          ) : (
            <span role="img" aria-label={name} className="flex size-12 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
              {initials}
            </span>
          )}
          <div className="min-w-0">
            <strong className="block truncate text-base font-semibold text-foreground">{name}</strong>
            {tagline && <p className="truncate text-sm text-muted-foreground">{tagline}</p>}
          </div>
        </div>
        {stats.length > 0 && (
          <dl className="mt-4 grid grid-flow-col auto-cols-fr gap-2 text-center">
            {stats.map((s) => (
              <div key={s.label} className="rounded-lg bg-muted/60 px-2 py-2">
                <dd className="text-base font-semibold tabular-nums text-foreground">{s.value}</dd>
                <dt className="text-xs text-muted-foreground">{s.label}</dt>
              </div>
            ))}
          </dl>
        )}
        <button
          type="button"
          aria-pressed={on}
          onClick={() => {
            const next = !on;
            if (following === undefined) setInner(next);
            onFollowingChange?.(next);
          }}
          className={cn(
            "mt-4 min-h-11 w-full rounded-lg text-sm font-medium transition-[transform,background-color] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            on ? "border border-input bg-transparent text-foreground hover:bg-muted" : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {on ? followingLabel : followLabel}
        </button>
      </article>
    );
  }
);
ProfileCard.displayName = "ProfileCard";

export { ProfileCard };
