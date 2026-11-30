"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface PresenceUser { id: string; name: string; /** Tone index 0 to 4. */ tone?: number; online?: boolean }

export interface PresenceAvatarStackProps extends Omit<LoaderBaseProps, "children"> {
  users: PresenceUser[];
  /** Avatars shown before the +N chip. */
  max?: number;
  size?: number;
}

const TONES = ["bg-primary text-primary-foreground", "bg-success text-primary-foreground", "bg-warning text-foreground", "bg-destructive text-primary-foreground", "bg-muted-foreground text-background"];
const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("");

/** Overlapping avatars of people in a document, with a +N overflow chip. */
export const PresenceAvatarStack = React.forwardRef<HTMLDivElement, PresenceAvatarStackProps>(({ users, max = 4, size = 28, className, label, ...props }, ref) => {
  const shown = users.slice(0, max);
  const more = users.length - shown.length;
  const box = { width: size, height: size, fontSize: Math.round(size * 0.34) };
  return (
    <div ref={ref} role="list" aria-label={label ?? `${users.length} ${users.length === 1 ? "person" : "people"} here`} className={cn("flex items-center", className)} {...props}>
      {shown.map((u, i) => (
        <span key={u.id} role="listitem" title={u.name} aria-label={u.name + (u.online === false ? ", away" : "")} style={box} className={cn("relative grid shrink-0 place-items-center rounded-full font-semibold ring-2 ring-background", TONES[(u.tone ?? i) % TONES.length], i > 0 && "-ml-1", u.online === false && "opacity-50")}>{initials(u.name)}</span>
      ))}
      {more > 0 && <span role="listitem" aria-label={`${more} more`} style={box} className="-ml-1 grid shrink-0 place-items-center rounded-full bg-muted font-semibold tabular-nums text-muted-foreground ring-2 ring-background">+{more}</span>}
    </div>
  );
});
PresenceAvatarStack.displayName = "PresenceAvatarStack";
