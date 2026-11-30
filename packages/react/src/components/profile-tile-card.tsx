"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useTilt } from "../lib/card-motion";

export interface ProfileTileStat {
  value: string;
  label: string;
}

export interface ProfileTileCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  name: string;
  role?: string;
  initials?: string;
  bio?: string;
  stats?: readonly ProfileTileStat[];
  /** Shows an availability dot on the avatar with this accessible label. */
  availableLabel?: string;
  following?: boolean;
  defaultFollowing?: boolean;
  onFollowingChange?: (following: boolean) => void;
  onMessage?: () => void;
}

const btn =
  "inline-flex min-h-11 flex-1 items-center justify-center rounded-full px-4 text-sm font-semibold transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A profile with a follow toggle and a light pointer tilt. */
const ProfileTileCard = React.forwardRef<HTMLDivElement, ProfileTileCardProps>(
  ({ name, role, initials, bio, stats = [], availableLabel, following, defaultFollowing = false, onFollowingChange, onMessage, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultFollowing);
    const on = following ?? inner;
    const tilt = useTilt(7, 1.012);
    const mark = initials ?? name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    return (
      <div ref={ref} className={cn("w-full max-w-[320px]", className)} {...tilt.handlers} {...props}>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-md" style={tilt.tiltStyle}>
          <div aria-hidden="true" className="h-16 bg-primary/15" />
          <div className="-mt-7 flex items-end gap-3 px-5">
            <span className="relative grid size-14 place-items-center rounded-full border-2 border-card bg-primary text-sm font-bold text-primary-foreground">
              {mark}
              {availableLabel ? <i role="img" aria-label={availableLabel} className="absolute bottom-0 right-0 size-3.5 rounded-full border-2 border-card bg-success" /> : null}
            </span>
            <div className="pb-1">
              <strong className="block leading-tight">{name}</strong>
              {role ? <span className="text-xs text-muted-foreground">{role}</span> : null}
            </div>
          </div>
          {bio ? <p className="px-5 pt-3 text-sm leading-relaxed text-muted-foreground">{bio}</p> : null}
          {stats.length ? (
            <dl className="flex gap-6 px-5 pt-3 text-xs text-muted-foreground">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd className="text-sm font-bold text-foreground">{s.value}</dd>
                  <dt>{s.label}</dt>
                </div>
              ))}
            </dl>
          ) : null}
          <div className="flex gap-2 p-5">
            <button
              type="button"
              aria-pressed={on}
              onClick={() => {
                if (following === undefined) setInner(!on);
                onFollowingChange?.(!on);
              }}
              className={cn(btn, on ? "border border-border bg-card text-foreground" : "bg-foreground text-background")}
            >
              {on ? "Following" : "Follow"}
            </button>
            <button type="button" onClick={onMessage} className={cn(btn, "border border-border")}>
              Message
            </button>
          </div>
          <i aria-hidden="true" className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={tilt.glareStyle} />
        </div>
      </div>
    );
  }
);
ProfileTileCard.displayName = "ProfileTileCard";

export { ProfileTileCard };
