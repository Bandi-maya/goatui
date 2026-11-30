"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconButton, SeekBar, formatTime, useControllable, usePlayback } from "../lib/media-utils";

export interface VideoPlayerControlsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  duration: number;
  /** The video surface, for example a <video> or a poster image. Controls overlay its bottom edge. */
  children?: React.ReactNode;
  time?: number;
  defaultTime?: number;
  onTimeChange?: (time: number) => void;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  muted?: boolean;
  defaultMuted?: boolean;
  onMutedChange?: (muted: boolean) => void;
  captions?: boolean;
  defaultCaptions?: boolean;
  onCaptionsChange?: (on: boolean) => void;
  onFullscreen?: () => void;
  autoAdvance?: boolean;
}

/** Video control bar over a surface: play, seek, time, mute, captions, fullscreen. */
const VideoPlayerControls = React.forwardRef<HTMLDivElement, VideoPlayerControlsProps>(
  ({ title, duration, children, time, defaultTime, onTimeChange, playing, defaultPlaying, onPlayingChange, muted, defaultMuted = false, onMutedChange, captions, defaultCaptions = false, onCaptionsChange, onFullscreen, autoAdvance, className, ...props }, ref) => {
    const p = usePlayback({ duration, time, defaultTime, onTimeChange, playing, defaultPlaying, onPlayingChange, autoAdvance });
    const [isMuted, setMuted] = useControllable(muted, defaultMuted, onMutedChange);
    const [cc, setCc] = useControllable(captions, defaultCaptions, onCaptionsChange);
    return (
      <div ref={ref} role="group" aria-label={title ? `Video player: ${title}` : "Video player"} className={cn("relative aspect-video w-full max-w-[560px] overflow-hidden rounded-2xl border border-border bg-secondary text-foreground", className)} {...props}>
        <div className="absolute inset-0">{children}</div>
        <div className="absolute inset-x-0 bottom-0 px-2 pb-1 pt-8 bg-background/90">
          <SeekBar label="Seek" value={p.time} max={duration} onChange={p.seek} className="h-8" />
          <div className="flex items-center gap-1">
            <IconButton icon={p.playing ? "pause" : "play"} label={p.playing ? "Pause" : "Play"} onClick={p.toggle} />
            <span className="text-xs tabular-nums">{formatTime(p.time)} / {formatTime(duration)}</span>
            <span className="flex-1" />
            <IconButton icon={isMuted ? "mute" : "volume"} label={isMuted ? "Unmute" : "Mute"} aria-pressed={isMuted} onClick={() => setMuted(!isMuted)} />
            <IconButton icon="captions" label="Captions" aria-pressed={cc} className={cc ? "bg-muted" : undefined} onClick={() => setCc(!cc)} />
            <IconButton icon="fullscreen" label="Fullscreen" onClick={onFullscreen} />
          </div>
        </div>
      </div>
    );
  }
);
VideoPlayerControls.displayName = "VideoPlayerControls";

export { VideoPlayerControls };
