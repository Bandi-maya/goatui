"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AgendaTrack {
  id: string;
  name: string;
}

export interface AgendaSession {
  id: string;
  trackId: string;
  time: string;
  title: string;
  speaker?: string;
}

export interface AgendaTrackViewProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title?: string;
  tracks: AgendaTrack[];
  sessions: AgendaSession[];
}

/** Conference agenda across parallel tracks: a time rail with one column per track. */
const AgendaTrackView = React.forwardRef<HTMLElement, AgendaTrackViewProps>(
  ({ className, "aria-label": ariaLabel, title, tracks, sessions, ...props }, ref) => {
    const times = React.useMemo(() => [...new Set(sessions.map((s) => s.time))], [sessions]);
    const at = (time: string, trackId: string) => sessions.find((s) => s.time === time && s.trackId === trackId);
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          {title && <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>}
          <div className={cn("overflow-x-auto", title && "mt-6")}>
            <div className="min-w-[560px]">
              <div className="grid gap-2" style={{ gridTemplateColumns: `64px repeat(${tracks.length}, minmax(0,1fr))` }}>
                <span aria-hidden />
                {tracks.map((t) => (
                  <p key={t.id} className="pb-1 text-center text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t.name}</p>
                ))}
                {times.map((time) => (
                  <React.Fragment key={time}>
                    <p className="pt-3 text-right text-xs tabular-nums text-muted-foreground">{time}</p>
                    {tracks.map((t) => {
                      const s = at(time, t.id);
                      return (
                        <div key={t.id} className="min-h-14 rounded-xl border border-border bg-card p-3">
                          {s ? (
                            <>
                              <p className="text-sm font-medium leading-snug text-foreground">{s.title}</p>
                              {s.speaker && <p className="mt-1 text-xs text-muted-foreground">{s.speaker}</p>}
                            </>
                          ) : (
                            <span aria-hidden className="block size-full" />
                          )}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
);
AgendaTrackView.displayName = "AgendaTrackView";

export { AgendaTrackView };
