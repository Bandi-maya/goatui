import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { StatusBadge } from "./status-badge";
import { AvatarGroup } from "./avatar-group";
import { formatCount } from "./social-utils";

export interface LiveRoomCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  host: string;
  topic?: string;
  speakers?: readonly { name: string; src?: string }[];
  listeners?: number;
  /** Ended rooms show "Ended" and disable the join button. */
  ended?: boolean;
  onJoin?: () => void;
  joinLabel?: string;
}

/** Live audio or video room: live badge, title, speakers, listener count and a join button. */
const LiveRoomCard = React.forwardRef<HTMLElement, LiveRoomCardProps>(({ title, host, topic, speakers = [], listeners, ended = false, onJoin, joinLabel = "Join", className, ...props }, ref) => (
  <article ref={ref} className={cn("rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
    <div className="flex items-center justify-between gap-2">
      {ended ? <StatusBadge status="neutral" hideDot>Ended</StatusBadge> : <StatusBadge status="danger" pulse>Live</StatusBadge>}
      {listeners !== undefined && <span className="text-xs tabular-nums text-muted-foreground">{formatCount(listeners)} listening</span>}
    </div>
    <h3 className="mt-3 text-sm font-semibold">{title}</h3>
    {topic && <p className="text-xs text-muted-foreground">{topic}</p>}
    <p className="mt-1 text-xs text-muted-foreground">Hosted by {host}</p>
    <div className="mt-4 flex items-center justify-between gap-3">
      <AvatarGroup people={speakers} max={4} />
      <Button size="sm" disabled={ended} onClick={onJoin}>{joinLabel}</Button>
    </div>
  </article>
));
LiveRoomCard.displayName = "LiveRoomCard";

export { LiveRoomCard };
