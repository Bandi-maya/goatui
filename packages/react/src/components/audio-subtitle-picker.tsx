"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface TrackOption {
  id: string;
  label: string;
}

export interface AudioSubtitlePickerProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onChange"> {
  "aria-label": string;
  audio: TrackOption[];
  subtitles: TrackOption[];
  selectedAudio?: string;
  defaultAudio?: string;
  selectedSubtitle?: string;
  defaultSubtitle?: string;
  onAudioChange?: (id: string) => void;
  onSubtitleChange?: (id: string) => void;
}

/** Audio and subtitle picker: two labelled radio lists. */
const AudioSubtitlePicker = React.forwardRef<HTMLElement, AudioSubtitlePickerProps>(
  (
    {
      className,
      "aria-label": ariaLabel,
      audio,
      subtitles,
      selectedAudio,
      defaultAudio,
      selectedSubtitle,
      defaultSubtitle,
      onAudioChange,
      onSubtitleChange,
      ...props
    },
    ref
  ) => {
    const [innerA, setInnerA] = React.useState(defaultAudio ?? audio[0]?.id);
    const [innerS, setInnerS] = React.useState(defaultSubtitle ?? subtitles[0]?.id);
    const a = selectedAudio ?? innerA;
    const s = selectedSubtitle ?? innerS;
    const list = (
      groupLabel: string,
      options: TrackOption[],
      current: string | undefined,
      pick: (id: string) => void
    ) => (
      <div role="radiogroup" aria-label={groupLabel} className="space-y-1">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={o.id === current}
            onClick={() => pick(o.id)}
            className={cn(
              "flex min-h-11 w-full items-center gap-2 rounded-xl px-3 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              o.id === current ? "font-medium text-foreground" : "text-muted-foreground hover:bg-muted/50"
            )}
          >
            <span aria-hidden className={cn("inline-flex size-5 items-center justify-center", o.id === current ? "text-primary" : "text-transparent")}>
              <IconCheck size={14} />
            </span>
            {o.label}
          </button>
        ))}
      </div>
    );
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-sm px-4 py-8 sm:px-6">
          <div className="grid gap-4 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2">
            <div>
              <h2 className="px-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Audio</h2>
              <div className="mt-1">{list("Audio", audio, a, (id) => { if (selectedAudio === undefined) setInnerA(id); onAudioChange?.(id); })}</div>
            </div>
            <div>
              <h2 className="px-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Subtitles</h2>
              <div className="mt-1">{list("Subtitles", subtitles, s, (id) => { if (selectedSubtitle === undefined) setInnerS(id); onSubtitleChange?.(id); })}</div>
            </div>
          </div>
        </div>
      </section>
    );
  }
);
AudioSubtitlePicker.displayName = "AudioSubtitlePicker";

export { AudioSubtitlePicker };
