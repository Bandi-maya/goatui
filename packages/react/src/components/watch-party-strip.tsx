import * as React from "react";
import { cn } from "../lib/utils";
import { UserAvatar } from "./user-avatar";

export type WatchPartyState = "watching" | "paused" | "buffering" | "away";

export interface WatchPartyMember {
  id: string;
  name: string;
  avatarSrc?: string;
  state?: WatchPartyState;
  host?: boolean;
}

export interface WatchPartyStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  members: readonly WatchPartyMember[];
  onInvite?: () => void;
}

const LABEL: Record<WatchPartyState, string> = { watching: "watching", paused: "paused", buffering: "buffering", away: "away" };

/** Presence strip for a watch party: who is here, who is buffering or away, and a sync summary. State is always text, never colour alone. */
const WatchPartyStrip = React.forwardRef<HTMLDivElement, WatchPartyStripProps>(({ members, onInvite, className, ...props }, ref) => {
  const behind = members.filter((m) => m.state === "buffering");
  const away = members.filter((m) => m.state === "away");
  const summary = members.length === 0 ? "Nobody is here yet." : behind.length > 0 ? `Waiting for ${behind.map((m) => m.name).join(", ")} to buffer` : away.length === members.length ? "Everyone is away" : "Everyone is in sync";
  return (
    <div ref={ref} className={cn("flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
      <ul aria-label="Watch party members" className="flex -space-x-2">
        {members.map((m) => {
          const s = m.state ?? "watching";
          return (
            <li key={m.id} title={`${m.name}${m.host ? " (host)" : ""}, ${LABEL[s]}`} className={cn("rounded-full ring-2 ring-card", s === "away" && "opacity-50")}>
              <UserAvatar name={m.name} src={m.avatarSrc} size="sm" />
              <span className="sr-only">{m.name}{m.host ? " (host)" : ""}, {LABEL[s]}</span>
            </li>
          );
        })}
      </ul>
      <p role="status" className="min-w-0 flex-1 text-xs text-muted-foreground">{summary}</p>
      {onInvite && <button type="button" onClick={onInvite} className="min-h-9 cursor-pointer rounded-lg border border-border px-3 text-xs font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Invite</button>}
    </div>
  );
});
WatchPartyStrip.displayName = "WatchPartyStrip";

export { WatchPartyStrip };
