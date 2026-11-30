"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { useControllable } from "../lib/use-controllable";
import { VolumeGlyph } from "./transport-icons";

export interface VolumeSliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Volume from 0 to 100. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (v: number) => void;
}

/** Speaker button that mutes and restores, with a slider. Shows the percent. Arrow keys step 5 and Home or End jump. */
const VolumeSlider = React.forwardRef<HTMLDivElement, VolumeSliderProps>(({ value, defaultValue = 70, onValueChange, className, ...props }, ref) => {
  const [v, setV] = useControllable<number>(value, defaultValue, onValueChange);
  const last = React.useRef(defaultValue || 70);
  const muted = v === 0;
  return (
    <div ref={ref} className={cn("flex items-center gap-2", className)} {...props}>
      <button type="button" aria-label={muted ? "Unmute" : "Mute"} aria-pressed={muted} onClick={() => { if (muted) setV(last.current); else { last.current = v; setV(0); } }} className="flex h-10 w-10 items-center justify-center rounded-md text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><VolumeGlyph muted={muted} /></button>
      <input type="range" aria-label="Volume" min={0} max={100} step={5} value={v} onChange={(e) => setV(Number(e.target.value))} className="h-6 flex-1 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      <span className="w-9 text-right text-xs tabular-nums text-muted-foreground">{v}%</span>
    </div>
  );
});
VolumeSlider.displayName = "VolumeSlider";

export { VolumeSlider };
