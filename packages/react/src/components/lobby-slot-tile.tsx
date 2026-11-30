"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar, PlusIcon, TickIcon } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface LobbySlotTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  player?: string;
  rank?: string;
  host?: boolean;
  ready?: boolean;
  /** Empty slot shows an invite action. */
  onInvite?: () => void;
}

/** Lobby player slot tile: filled slot with ready state or empty invite slot. */
export const LobbySlotTile = React.forwardRef<HTMLDivElement, LobbySlotTileProps>(function LobbySlotTile(
  { className, player, rank = "Diamond I", host = false, ready = false, onInvite, ...props }, ref
) {
  if (!player) {
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        onClick={onInvite}
        className={cn("flex w-full max-w-[150px] flex-col items-center gap-1.5 rounded-xl border border-dashed border-border bg-background p-4 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", FOCUS_RING, className)}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        <PlusIcon size={18} />
        <span className="text-xs font-medium">Invite</span>
      </button>
    );
  }
  return (
    <div ref={ref} className={cn("w-full max-w-[150px] rounded-xl border p-3 text-center", ready ? "border-success/40 bg-success/5" : "border-border bg-card", className)} {...props}>
      <div className="relative mx-auto w-fit">
        <InitialsAvatar name={player} size={40} />
        {host && (
          <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-warning text-warning-foreground" aria-label="Host" title="Host">
            <svg viewBox="0 0 24 24" className="size-2.5 fill-current" aria-hidden="true"><path d="M3 7l4 4 5-6 5 6 4-4v10H3V7z" /></svg>
          </span>
        )}
      </div>
      <p className="mt-1.5 break-words text-sm font-medium text-foreground">{player}</p>
      <p className="break-words text-[10px] text-muted-foreground">{rank}</p>
      <span className={cn("mt-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium", ready ? "bg-success/10 text-success" : "bg-muted text-muted-foreground")}>
        {ready && <TickIcon size={9} />}
        {ready ? "Ready" : "Not ready"}
      </span>
    </div>
  );
});
