"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Join a shared album with an invite code. */
export interface JoinAlbumCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onJoin"> {
  heading?: string;
  onJoin?: (code: string) => void;
}

export const JoinAlbumCard = React.forwardRef<HTMLDivElement, JoinAlbumCardProps>(
  function JoinAlbumCard(
    { className, heading = "Join a shared album", onJoin, ...props },
    ref
  ) {
    const [code, setCode] = React.useState("");
    const [joined, setJoined] = React.useState(false);
    const valid = /^[A-Z0-9]{6}$/.test(code);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">{heading}</h4>
        {joined ? (
          <p role="status" className="mt-2 text-sm text-success">
            Joined "Reddy wedding" - 312 photos are syncing to your library.
          </p>
        ) : (
          <>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Enter the 6-character code the owner shared with you.
            </p>
            <div className="mt-2.5 flex gap-2">
              <input
                aria-label="Album invite code"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6))}
                placeholder="e.g. K7P2QX"
                className="min-w-0 flex-1 rounded-md border border-border bg-transparent px-3 py-2 text-sm uppercase tracking-[0.2em] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="button"
                disabled={!valid}
                onClick={() => {
                  setJoined(true);
                  onJoin?.(code);
                }}
                className="rounded-md border border-primary bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-40"
              >
                Join
              </button>
            </div>
          </>
        )}
      </div>
    );
  }
);

export default JoinAlbumCard;
