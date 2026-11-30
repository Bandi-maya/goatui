"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { HoverPanel, useControllable, focusRing } from "../lib/overlay-utils";

export interface ProfileHoverStat {
  value: string;
  label: string;
}

export interface ProfileHoverCardProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** The inline trigger, usually a link or a mention. */
  children: React.ReactElement;
  name: string;
  handle?: string;
  bio?: string;
  initials?: string;
  stats?: readonly ProfileHoverStat[];
  following?: boolean;
  defaultFollowing?: boolean;
  onFollowingChange?: (following: boolean) => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** A hover card that previews a person and lets you follow them. */
const ProfileHoverCard = React.forwardRef<HTMLSpanElement, ProfileHoverCardProps>(
  ({ children, name, handle, bio, initials, stats = [], following, defaultFollowing = false, onFollowingChange, open, onOpenChange, className, ...props }, ref) => {
    const [isFollowing, setFollowing] = useControllable(following, defaultFollowing, onFollowingChange);
    return (
      <span ref={ref} className={cn("inline-flex", className)} {...props}>
        <HoverPanel
          role="group"
          label={`${name} profile`}
          open={open}
          onOpenChange={onOpenChange}
          trigger={children}
          panelClassName="w-64 rounded-xl border border-border bg-popover p-4 text-left text-popover-foreground shadow-lg"
          panel={
            <>
              <span className="flex items-center gap-3">
                <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {initials ?? name.slice(0, 2).toUpperCase()}
                </span>
                <span className="min-w-0">
                  <strong className="block truncate text-sm">{name}</strong>
                  {handle ? <span className="text-xs text-muted-foreground">{handle}</span> : null}
                </span>
              </span>
              {bio ? <span className="mt-3 block text-xs leading-relaxed text-muted-foreground">{bio}</span> : null}
              {stats.length ? (
                <span className="mt-3 flex gap-4 text-xs">
                  {stats.map((s) => (
                    <span key={s.label}>
                      <strong className="mr-1">{s.value}</strong>
                      <span className="text-muted-foreground">{s.label}</span>
                    </span>
                  ))}
                </span>
              ) : null}
              <button
                type="button"
                aria-pressed={isFollowing}
                onClick={() => setFollowing(!isFollowing)}
                className={cn("mt-3 min-h-11 w-full rounded-full text-sm font-semibold transition-transform active:scale-[0.96]", focusRing, isFollowing ? "border border-border text-foreground" : "bg-foreground text-background")}
              >
                {isFollowing ? "Following" : "Follow"}
              </button>
            </>
          }
        />
      </span>
    );
  }
);
ProfileHoverCard.displayName = "ProfileHoverCard";

export { ProfileHoverCard };
