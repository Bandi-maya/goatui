"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";

export interface PodcastPlatformLink {
  id: string;
  label: string;
  href: string;
}

export interface PodcastSubscribeGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  subscribed?: boolean;
  defaultSubscribed?: boolean;
  onSubscribedChange?: (subscribed: boolean) => void;
  /** Where to listen: Apple, Spotify, RSS and so on. Links open in a new tab. */
  platforms?: readonly PodcastPlatformLink[];
}

/** Subscribe toggle plus links to listening platforms. */
const PodcastSubscribeGroup = React.forwardRef<HTMLDivElement, PodcastSubscribeGroupProps>(({ subscribed, defaultSubscribed = false, onSubscribedChange, platforms = [], className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultSubscribed);
  const on = subscribed ?? inner;
  return (
    <div ref={ref} role="group" aria-label="Subscribe" className={cn("flex flex-wrap items-center gap-2", className)} {...props}>
      <Button size="sm" variant={on ? "outline" : "default"} aria-pressed={on} onClick={() => { if (subscribed === undefined) setInner(!on); onSubscribedChange?.(!on); }}>{on ? "Subscribed" : "Subscribe"}</Button>
      {platforms.map((p) => (
        <a key={p.id} href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center rounded-lg border border-border px-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{p.label}</a>
      ))}
    </div>
  );
});
PodcastSubscribeGroup.displayName = "PodcastSubscribeGroup";

export { PodcastSubscribeGroup };
