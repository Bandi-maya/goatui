"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useSpring } from "../lib/card-motion";

export interface VinylRecordProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  title: string;
  artist: string;
  /** Total length in seconds. */
  duration?: number;
  sideLabel?: string;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** A sleeve with a disc that slides out and spins while playing. */
const VinylRecord = React.forwardRef<HTMLDivElement, VinylRecordProps>(
  ({ title, artist, duration = 305, sideLabel = "A side · 33⅓", playing, defaultPlaying = false, onPlayingChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultPlaying);
    const on = playing ?? inner;
    const [seconds, setSeconds] = React.useState(0);
    const out = useSpring(on ? 1 : 0, { stiffness: 120, damping: 14 });
    React.useEffect(() => {
      if (!on) return;
      const id = window.setInterval(() => setSeconds((s) => (s + 1) % duration), 1000);
      return () => window.clearInterval(id);
    }, [on, duration]);
    const toggle = () => {
      if (playing === undefined) setInner(!on);
      onPlayingChange?.(!on);
    };
    return (
      <div ref={ref} className={cn("relative w-full max-w-[420px] pr-[24%]", className)} {...props}>
        <div className="absolute inset-y-0 left-0 flex w-full items-center" style={{ transform: `translateX(${(out * 46).toFixed(2)}%)` }}>
          <div
            data-testid="vinyl-platter"
            data-spinning={on}
            className={cn(
              "ml-auto aspect-square h-[92%] rounded-full border border-border bg-foreground [background-image:repeating-radial-gradient(circle,transparent_0_3px,oklch(1_0_0/0.06)_3px_4px)] motion-reduce:animate-none",
              on && "animate-[spin_2.4s_linear_infinite]"
            )}
          >
            <span className="m-auto mt-[33%] flex h-[34%] w-[34%] flex-col items-center justify-center rounded-full bg-primary text-center text-[9px] font-bold leading-tight text-primary-foreground">
              {title}
            </span>
          </div>
        </div>
        <div className="relative z-10 flex overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-md">
          <div aria-hidden="true" className="aspect-square w-2/5 shrink-0 bg-primary/15" />
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-4">
            <div>
              <strong className="block truncate text-base">{title}</strong>
              <span className="block truncate text-xs text-muted-foreground">{artist}</span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{sideLabel}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={toggle}
                aria-pressed={on}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {on ? "Pause" : "Play"}
              </button>
              <span className="text-xs tabular-nums text-muted-foreground">
                {fmt(seconds)} / {fmt(duration)}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }
);
VinylRecord.displayName = "VinylRecord";

export { VinylRecord };
