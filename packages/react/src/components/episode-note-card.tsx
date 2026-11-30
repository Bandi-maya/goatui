"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Personal note pinned to an episode timestamp. */
export interface EpisodeNoteCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSave" | "onJump"> {
  episodeTitle?: string;
  atSec?: number;
  defaultNote?: string;
  onSave?: (note: string) => void;
  onJump?: () => void;
}

export const EpisodeNoteCard = React.forwardRef<HTMLDivElement, EpisodeNoteCardProps>(
  function EpisodeNoteCard(
    {
      className,
      episodeTitle = "The 4 AM startup shift",
      atSec = 754,
      defaultNote = "His point about hiring slow applies to us.",
      onSave,
      onJump,
      ...props
    },
    ref
  ) {
    const [note, setNote] = React.useState(defaultNote);
    const [saved, setSaved] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-medium text-foreground">{episodeTitle}</p>
          <button
            type="button"
            onClick={onJump}
            className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary tabular-nums"
          >
            {fmtTime(atSec)}
          </button>
        </div>
        <textarea
          aria-label="Note at this timestamp"
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
            setSaved(false);
          }}
          rows={2}
          className="mt-2.5 w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        />
        <div className="mt-2 flex items-center justify-between">
          <span role="status" className="text-[11px] text-success">
            {saved ? "Note saved" : ""}
          </span>
          <button
            type="button"
            onClick={() => {
              setSaved(true);
              onSave?.(note);
            }}
            className="rounded-md border border-primary bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Save note
          </button>
        </div>
      </div>
    );
  }
);

export default EpisodeNoteCard;
