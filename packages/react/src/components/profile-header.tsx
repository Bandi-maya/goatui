import * as React from "react";
import { cn } from "../lib/utils";
import { UserAvatar } from "./user-avatar";
import { SocialStats, type SocialStat } from "./social-stats";

export interface ProfileHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  name: string;
  handle?: string;
  bio?: React.ReactNode;
  avatarSrc?: string;
  coverSrc?: string;
  verified?: boolean;
  stats?: readonly SocialStat[];
  /** Follow, Message or Edit profile buttons. */
  actions?: React.ReactNode;
  status?: "online" | "away" | "busy" | "offline";
}

/** Cover, avatar, name, bio, stats and actions. The name is the h1 of the header. */
const ProfileHeader = React.forwardRef<HTMLElement, ProfileHeaderProps>(({ name, handle, bio, avatarSrc, coverSrc, verified, stats, actions, status, className, ...props }, ref) => (
  <header ref={ref} className={cn("overflow-hidden rounded-2xl border border-border bg-card text-card-foreground", className)} {...props}>
    <div className="h-28 sm:h-36 bg-primary/30" style={coverSrc ? { backgroundImage: `url(${coverSrc})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined} data-cover />
    <div className="px-5 pb-5">
      <div className="-mt-8 flex items-end justify-between gap-3">
        <UserAvatar name={name} src={avatarSrc} size="lg" status={status} className="rounded-full ring-4 ring-card" />
        {actions && <div className="flex gap-2">{actions}</div>}
      </div>
      <h1 className="mt-3 flex items-center gap-1.5 text-lg font-semibold tracking-tight">
        {name}
        {verified && (
          <svg viewBox="0 0 20 20" className="size-4 text-primary" role="img" aria-label="Verified">
            <path fill="currentColor" d="M10 1.5l2.2 1.6 2.7-.1.9 2.6 2.2 1.6-.8 2.6.8 2.6-2.2 1.6-.9 2.6-2.7-.1L10 18.5l-2.2-1.6-2.7.1-.9-2.6L2 12.8l.8-2.6L2 7.6l2.2-1.6.9-2.6 2.7.1z" />
            <path d="M7 10.2l2 2 4-4.2" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="stroke-primary-foreground" />
          </svg>
        )}
      </h1>
      {handle && <p className="text-xs text-muted-foreground">{handle}</p>}
      {bio && <p className="mt-2 max-w-prose text-sm text-foreground/90">{bio}</p>}
      {stats && stats.length > 0 && <SocialStats className="mt-4" stats={stats} />}
    </div>
  </header>
));
ProfileHeader.displayName = "ProfileHeader";

export { ProfileHeader };
