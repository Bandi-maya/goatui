"use client";

import * as React from "react";
import { cn, motion, focusRing, useT, KitIcon } from "../lib/accordion-kit";

export interface Track {
  value: string;
  title: string;
  artist: string;
  /** Duration label such as "3:42". */
  length: string;
}

export interface TracklistAccordionProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "defaultValue" | "onChange"> {
  tracks: readonly Track[];
  /** Controlled playing track value, or null when paused. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
}

function Equalizer() {
  const t = useT();
  return (
    <span aria-hidden="true" className="flex h-4 items-end gap-0.5">
      {[0, 1, 2].map((i) => (
        <motion.span key={i} animate={{ scaleY: [0.3, 1, 0.5, 0.9, 0.3] }} transition={t({ duration: 1.1, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" })} style={{ originY: 1 }} className="h-full w-1 rounded-sm bg-primary" />
      ))}
    </span>
  );
}

/** Numbered tracks. The playing row grows live equalizer bars. */
const TracklistAccordion = React.forwardRef<HTMLOListElement, TracklistAccordionProps>(
  ({ tracks, value, defaultValue = null, onValueChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<string | null>(defaultValue);
    const playing = value !== undefined ? value : inner;
    const set = (v: string | null) => {
      if (value === undefined) setInner(v);
      onValueChange?.(v);
    };
    return (
      <ol ref={ref} className={cn("w-full rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
        {tracks.map((tr, i) => {
          const on = playing === tr.value;
          return (
            <li key={tr.value} className="list-none border-b border-border last:border-b-0">
              <button type="button" aria-pressed={on} aria-label={`${on ? "Pause" : "Play"} ${tr.title} by ${tr.artist}`} onClick={() => set(on ? null : tr.value)} className={cn("flex min-h-11 w-full items-center gap-3 px-4 py-2 text-left transition-colors hover:bg-muted", on && "bg-muted", focusRing)}>
                <span className="grid w-6 place-items-center text-xs tabular-nums text-muted-foreground">{on ? <Equalizer /> : String(i + 1).padStart(2, "0")}</span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className={cn("truncate text-sm font-medium", on && "text-primary")}>{tr.title}</span>
                  <span className="truncate text-xs text-muted-foreground">{tr.artist}</span>
                </span>
                <span className="text-xs tabular-nums text-muted-foreground">{tr.length}</span>
                <KitIcon name={on ? "pause" : "play"} size={13} className="text-muted-foreground" />
              </button>
            </li>
          );
        })}
      </ol>
    );
  }
);
TracklistAccordion.displayName = "TracklistAccordion";

export { TracklistAccordion };
