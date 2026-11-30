"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface } from "./glass-surface";

export interface GlassTimelineEvent { id: string; title: string; /** Display time such as "Today, 4:12 PM". */ time: string; /** Machine time for the time element. */ datetime?: string }

export interface GlassTimelineProps extends React.HTMLAttributes<HTMLOListElement> {
  events: readonly GlassTimelineEvent[];
  /** Accessible name. Default "Activity". */
  label?: string;
}

/** Activity timeline on a glass lens. An ordered list with a rail and dots. */
export function GlassTimeline({ events, label = "Activity", className, ...props }: GlassTimelineProps) {
  return (
    <GlassSurface radius={20} className="w-full">
      <ol aria-label={label} className={cn("m-0 list-none p-4", className)} {...props}>
        {events.map((e, i) => (
          <li key={e.id} className="relative flex gap-3 pb-4 last:pb-0">
            <span aria-hidden="true" className="relative mt-1.5 flex flex-col items-center">
              <span className={cn("size-2.5 rounded-full", i === 0 ? "bg-white" : "bg-white/50")} />
              {i < events.length - 1 && <span className="absolute top-3 h-[calc(100%+0.5rem)] w-px bg-white/25" style={{ height: "calc(100% + 1.1rem)" }} />}
            </span>
            <div>
              <p className="m-0 text-sm">{e.title}</p>
              <time dateTime={e.datetime} className="text-xs text-white/60">{e.time}</time>
            </div>
          </li>
        ))}
      </ol>
    </GlassSurface>
  );
}
