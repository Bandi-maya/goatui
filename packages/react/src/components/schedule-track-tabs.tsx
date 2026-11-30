"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface TrackSession {
  id: string;
  title: string;
  speaker?: string;
  /** Preformatted, e.g. "10:00 - 10:45". */
  time?: string;
  room?: string;
}

export interface ScheduleTrack {
  id: string;
  label: string;
  sessions: TrackSession[];
}

export interface ScheduleTrackTabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  tracks?: ScheduleTrack[];
  activeTrackId?: string;
  defaultActiveTrackId?: string;
  onTrackChange?: (trackId: string) => void;
  onSelectSession?: (sessionId: string) => void;
}

/** Event schedule with per-track tabs and timed sessions under each. */
export const ScheduleTrackTabs = React.forwardRef<HTMLDivElement, ScheduleTrackTabsProps>(function ScheduleTrackTabs(
  { className, title, tracks = [], activeTrackId, defaultActiveTrackId, onTrackChange, onSelectSession, ...props }, ref
) {
  const isControlled = activeTrackId !== undefined;
  const [inner, setInner] = React.useState(defaultActiveTrackId ?? tracks[0]?.id);
  const active = isControlled ? activeTrackId : inner;
  const track = tracks.find((t) => t.id === active) ?? tracks[0];

  const pick = (id: string) => {
    if (!isControlled) setInner(id);
    onTrackChange?.(id);
  };

  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      {title && <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>}
      <div role="tablist" aria-label="Tracks" className="flex gap-1 overflow-x-auto border-b border-border">
        {tracks.map((t) => {
          const on = t.id === track?.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => pick(t.id)}
              className={cn(
                "-mb-px shrink-0 border-b-2 px-3 py-2 text-sm font-medium transition-colors",
                FOCUS_RING,
                on ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {track && (
        <ol role="tabpanel" className="mt-3 space-y-2">
          {track.sessions.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => onSelectSession?.(s.id)}
                className={cn("flex w-full items-center gap-3 rounded-lg border border-border bg-card p-3 text-left text-card-foreground transition-colors hover:bg-muted/60", FOCUS_RING)}
              >
                {s.time && <span className="w-24 shrink-0 text-xs font-semibold tabular-nums text-muted-foreground">{s.time}</span>}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-foreground">{s.title}</span>
                  <span className="block truncate text-xs text-muted-foreground">{s.speaker}{s.speaker && s.room && " · "}{s.room}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
});
