"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PauseIcon, PlayIcon, useControllable } from "../lib/bff-shared";

export interface PlayPauseButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  size?: "md" | "lg";
}

/** Play and pause icons cross-fade as the state flips. */
const PlayPauseButton = React.forwardRef<HTMLButtonElement, PlayPauseButtonProps>(
  ({ playing, defaultPlaying = false, onPlayingChange, size = "md", className, ...props }, ref) => {
    const [on, setOn] = useControllable(playing, defaultPlaying, onPlayingChange);
    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={on}
        aria-label={on ? "Pause" : "Play"}
        onClick={() => setOn(!on)}
        className={cn(
          "relative grid place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-95 disabled:opacity-50",
          size === "lg" ? "h-16 w-16" : "h-11 w-11",
          className
        )}
        {...props}
      >
        <PlayIcon className={cn("absolute h-1/2 w-1/2 transition-all duration-200 motion-reduce:transition-none", on ? "scale-50 opacity-0" : "scale-100 opacity-100")} />
        <PauseIcon className={cn("absolute h-1/2 w-1/2 transition-all duration-200 motion-reduce:transition-none", on ? "scale-100 opacity-100" : "scale-50 opacity-0")} />
      </button>
    );
  }
);
PlayPauseButton.displayName = "PlayPauseButton";
export { PlayPauseButton };
