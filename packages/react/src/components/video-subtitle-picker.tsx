"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useRovingKeys } from "./creative-utils";

export interface SubtitleTrack {
  id: string;
  label: string;
  /** Marks auto-generated captions. */
  auto?: boolean;
}

export interface VideoSubtitlePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  tracks: readonly SubtitleTrack[];
  /** Track id, or null for off. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string | null) => void;
  offLabel?: string;
}

/** Subtitle choices with an Off option, as a vertical radio group. */
const VideoSubtitlePicker = React.forwardRef<HTMLDivElement, VideoSubtitlePickerProps>(({ tracks, value, defaultValue = null, onValueChange, offLabel = "Off", className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string | null>(defaultValue);
  const v = value === undefined ? inner : value;
  const onKeyDown = useRovingKeys({ select: true, vertical: true });
  const items: { id: string | null; label: string; auto?: boolean }[] = [{ id: null, label: offLabel }, ...tracks];
  return (
    <div ref={ref} role="radiogroup" aria-label="Subtitles" onKeyDown={onKeyDown} className={cn("inline-flex min-w-40 flex-col rounded-xl border border-border bg-card p-1", className)} {...props}>
      {items.map((o) => {
        const on = o.id === v;
        return (
          <button key={o.id ?? "off"} type="button" role="radio" aria-checked={on} data-roving tabIndex={on ? 0 : -1} onClick={() => { if (value === undefined) setInner(o.id); onValueChange?.(o.id); }}
            className={cn("flex min-h-9 cursor-pointer items-center justify-between gap-4 rounded-lg px-3 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "bg-primary/10 font-medium" : "hover:bg-muted")}>
            <span>{o.label}{o.auto && <span className="text-muted-foreground"> (auto)</span>}</span>
            {on && <span aria-hidden>✓</span>}
          </button>
        );
      })}
    </div>
  );
});
VideoSubtitlePicker.displayName = "VideoSubtitlePicker";

export { VideoSubtitlePicker };
