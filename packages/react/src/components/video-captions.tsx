"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CaptionCue {
  start: number;
  end: number;
  text: string;
}

export interface VideoCaptionsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  cues: readonly CaptionCue[];
  /** Current playback time in seconds. */
  time: number;
  size?: "sm" | "md" | "lg";
  /** Hide the captions without removing the live region. */
  hidden?: boolean;
}

const sizes = { sm: "text-xs", md: "text-sm", lg: "text-lg" } as const;

/** A caption strip for a video surface. Shows the cue that covers the current time. */
const VideoCaptions = React.forwardRef<HTMLDivElement, VideoCaptionsProps>(({ cues, time, size = "md", hidden = false, className, ...props }, ref) => {
  const cue = cues.find((c) => time >= c.start && time < c.end);
  return (
    <div ref={ref} role="region" aria-label="Captions" className={cn("pointer-events-none flex min-h-12 w-full justify-center px-4 pb-2", className)} {...props}>
      <p aria-live="off" className={cn("max-w-[90%] rounded-md bg-background/80 px-2 py-1 text-center font-medium text-foreground", sizes[size], (!cue || hidden) && "invisible")}>
        {cue && !hidden ? cue.text : "\u00a0"}
      </p>
    </div>
  );
});
VideoCaptions.displayName = "VideoCaptions";

export { VideoCaptions };
