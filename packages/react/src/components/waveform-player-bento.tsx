"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoPlayIcon, BentoPauseIcon } from "./bento-shared";

const WAVE_BARS = Array.from({ length: 48 }, (_, i) =>
  Math.round(22 + 62 * Math.abs(Math.sin(i * 1.7) * 0.6 + Math.sin(i * 0.55) * 0.4))
);

export interface WaveformTrack {
  title: string;
  duration: string;
}

export interface WaveformPlayerBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  trackTitle?: string;
  trackArtist?: string;
  /** Seconds. Default 94. */
  duration?: number;
  /** Start position in seconds. Default 28. */
  initialPosition?: number;
  upNext?: WaveformTrack[];
  formatBadge?: string;
  formatRows?: { label: string; value: string }[];
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Audio-player bento: playable simulated waveform with pointer seek, up-next and format tiles. */
const WaveformPlayerBento = React.forwardRef<HTMLElement, WaveformPlayerBentoProps>(
  (
    {
      trackTitle = "Marquee field notes",
      trackArtist = "goat.ui sounds",
      duration: DUR = 94,
      initialPosition = 28,
      upNext = [
        { title: "Bento sketches", duration: "0:58" },
        { title: "Gallery walkthrough", duration: "2:12" },
        { title: "Carousel field test", duration: "1:47" },
      ],
      formatBadge = "FLAC",
      formatRows = [
        { label: "Depth", value: "24-bit" },
        { label: "Rate", value: "48 kHz" },
        { label: "Size", value: "18.2 MB" },
      ],
      className,
      ...props
    },
    ref
  ) => {
    const [pos, setPos] = React.useState(initialPosition);
    const [playing, setPlaying] = React.useState(false);
    React.useEffect(() => {
      if (!playing) return;
      const id = setInterval(() => setPos((p) => (p + 0.2 >= DUR ? 0 : p + 0.2)), 200);
      return () => clearInterval(id);
    }, [playing, DUR]);
    const played = Math.round((pos / DUR) * WAVE_BARS.length);
    const seek = (e: React.PointerEvent<HTMLDivElement>) => {
      const r = e.currentTarget.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      setPos(ratio * DUR);
    };
    return (
      <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Audio player bento" {...props}>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
          <div className={cn(BENTO_TILE, "col-span-2 p-4 sm:p-5")}>
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold text-foreground">{trackTitle}</h3>
                <p className="text-[11px] text-muted-foreground">{trackArtist}</p>
              </div>
              <button
                type="button"
                aria-label={playing ? "Pause" : "Play"}
                onClick={() => setPlaying((v) => !v)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-transform hover:scale-105 active:scale-95"
              >
                {playing ? <BentoPauseIcon size={16} /> : <BentoPlayIcon size={16} />}
              </button>
            </div>
            <div
              className="mt-3 flex h-12 cursor-pointer items-center gap-[3px]"
              role="slider"
              aria-label="Seek"
              aria-valuemin={0}
              aria-valuemax={DUR}
              aria-valuenow={Math.round(pos)}
              onPointerDown={seek}
            >
              {WAVE_BARS.map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} className={cn("flex-1 rounded-full", i < played ? "bg-primary" : "bg-muted-foreground/25")} />
              ))}
            </div>
            <div className="mt-1.5 flex justify-between font-mono text-[10px] text-muted-foreground">
              <span>{fmt(pos)}</span>
              <span>{fmt(DUR)}</span>
            </div>
          </div>
          <div className={cn(BENTO_TILE, "p-3.5 sm:p-4")}>
            <h3 className="text-xs font-bold text-foreground">Up next</h3>
            <ul className="mt-1.5">
              {upNext.map((t, i) => (
                <li key={t.title} className={cn("flex items-baseline justify-between gap-2 py-1.5", i > 0 && "border-t border-border")}>
                  <span className="min-w-0 truncate text-[11px] text-foreground">{t.title}</span>
                  <span className="shrink-0 font-mono text-[9px] text-muted-foreground">{t.duration}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={cn(BENTO_TILE, "flex flex-col justify-between p-3.5 sm:p-4")}>
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-foreground">Format</h3>
              <span className="rounded-sm border border-primary/40 bg-primary/5 px-1.5 py-0.5 text-[9px] font-bold text-primary">{formatBadge}</span>
            </div>
            <ul className="mt-1.5 space-y-1 text-[11px]">
              {formatRows.map((r) => (
                <li key={r.label} className="flex justify-between">
                  <span className="text-muted-foreground">{r.label}</span>
                  <span className="font-mono text-foreground">{r.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    );
  }
);
WaveformPlayerBento.displayName = "WaveformPlayerBento";

export { WaveformPlayerBento };
