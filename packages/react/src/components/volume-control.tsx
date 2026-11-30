"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconButton, focusRing, useControllable } from "../lib/media-utils";

export interface VolumeControlProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "onVolumeChange"> {
  /** Volume from 0 to 1. */
  volume?: number;
  defaultVolume?: number;
  onVolumeChange?: (volume: number) => void;
  muted?: boolean;
  defaultMuted?: boolean;
  onMutedChange?: (muted: boolean) => void;
}

/** Mute button with a volume slider. Dragging above zero unmutes. */
const VolumeControl = React.forwardRef<HTMLDivElement, VolumeControlProps>(({ volume, defaultVolume = 0.7, onVolumeChange, muted, defaultMuted = false, onMutedChange, className, ...props }, ref) => {
  const [v, setV] = useControllable(volume, defaultVolume, onVolumeChange);
  const [m, setM] = useControllable(muted, defaultMuted, onMutedChange);
  const shown = m ? 0 : v;
  return (
    <div ref={ref} className={cn("inline-flex w-full max-w-[220px] items-center gap-1", className)} {...props}>
      <IconButton icon={shown === 0 ? "mute" : "volume"} label={m || v === 0 ? "Unmute" : "Mute"} aria-pressed={m} onClick={() => setM(!m)} />
      <input
        type="range"
        aria-label="Volume"
        aria-valuetext={`${Math.round(shown * 100)}%`}
        min={0}
        max={100}
        value={Math.round(shown * 100)}
        onChange={(e) => {
          const next = Number(e.target.value) / 100;
          setV(next);
          if (next > 0 && m) setM(false);
        }}
        className={cn("h-11 flex-1 cursor-pointer accent-primary", focusRing)}
      />
    </div>
  );
});
VolumeControl.displayName = "VolumeControl";

export { VolumeControl };
