"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Lobby { id: string; name: string; mode: string; players: number; capacity: number; pingMs?: number; locked?: boolean }
export interface LobbyListProps extends React.HTMLAttributes<HTMLDivElement> {
  lobbies: readonly Lobby[];
  onJoin?: (id: string) => void;
}

/** Open lobbies as a table you can filter by name and hide full rooms. Ping is a number with a word, never colour alone. */
const LobbyList = React.forwardRef<HTMLDivElement, LobbyListProps>(({ lobbies, onJoin, className, ...props }, ref) => {
  const [q, setQ] = React.useState("");
  const [hideFull, setHideFull] = React.useState(false);
  const rows = lobbies.filter((l) => l.name.toLowerCase().includes(q.toLowerCase()) && (!hideFull || l.players < l.capacity));
  const ping = (p?: number) => (p == null ? "-" : `${p} ms ${p < 60 ? "good" : p < 120 ? "fair" : "slow"}`);
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      <div className="flex gap-2 border-b border-border p-2">
        <input aria-label="Search lobbies" placeholder="Search lobbies" value={q} onChange={(e) => setQ(e.target.value)} className="h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        <button type="button" aria-pressed={hideFull} onClick={() => setHideFull((v) => !v)} className={cn("h-10 rounded-md border px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", hideFull ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground")}>Hide full</button>
      </div>
      {rows.length === 0 ? <p className="p-4 text-center text-sm text-muted-foreground">No lobbies match.</p> : <ul>{rows.map((l) => { const full = l.players >= l.capacity; return (
        <li key={l.id} className="flex items-center gap-3 border-b border-border px-3 py-2 last:border-b-0">
          <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-foreground">{l.name}{l.locked && <span className="ml-1 text-xs font-normal text-muted-foreground">(password)</span>}</p><p className="text-xs tabular-nums text-muted-foreground">{l.mode} · {ping(l.pingMs)}</p></div>
          <span className="text-sm tabular-nums text-foreground">{l.players}/{l.capacity}</span>
          <button type="button" disabled={full} aria-label={`Join ${l.name}`} onClick={() => onJoin?.(l.id)} className="h-9 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:bg-muted disabled:text-muted-foreground">{full ? "Full" : "Join"}</button>
        </li>); })}</ul>}
    </div>
  );
});
LobbyList.displayName = "LobbyList";

export { LobbyList };
