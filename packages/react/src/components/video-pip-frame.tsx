import * as React from "react";
import { cn } from "../lib/utils";

export type PipCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

export interface VideoPipFrameProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** The video element or poster. */
  children: React.ReactNode;
  title: string;
  onExpand?: () => void;
  onClose?: () => void;
  playing?: boolean;
  onPlayPause?: () => void;
  /** Fix the frame to a screen corner. Omit to place it yourself. */
  corner?: PipCorner;
}

const CORNERS: Record<PipCorner, string> = { "top-left": "fixed left-4 top-4", "top-right": "fixed right-4 top-4", "bottom-left": "fixed bottom-4 left-4", "bottom-right": "fixed bottom-4 right-4" };

/** In-page picture-in-picture frame with play, expand and close. Not the browser PiP window, and not draggable. */
const VideoPipFrame = React.forwardRef<HTMLDivElement, VideoPipFrameProps>(({ children, title, onExpand, onClose, playing, onPlayPause, corner, className, ...props }, ref) => {
  const btn = "flex size-8 cursor-pointer items-center justify-center rounded-full bg-background/85 text-xs hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} role="region" aria-label={`Mini player: ${title}`} className={cn("group z-50 w-64 overflow-hidden rounded-xl border border-border bg-card shadow-lg", corner && CORNERS[corner], className)} {...props}>
      <div className="relative aspect-video bg-muted">
        {children}
        <div className="absolute inset-x-0 top-0 flex justify-between p-1.5 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 motion-reduce:transition-none">
          {onExpand ? <button type="button" aria-label="Expand" onClick={onExpand} className={btn}>⤢</button> : <span />}
          {onClose && <button type="button" aria-label="Close mini player" onClick={onClose} className={btn}>✕</button>}
        </div>
        {onPlayPause && <button type="button" aria-label={playing ? "Pause" : "Play"} aria-pressed={!!playing} onClick={onPlayPause} className={cn(btn, "absolute bottom-1.5 left-1.5")}>{playing ? "❚❚" : "▶"}</button>}
      </div>
      <p className="truncate px-2 py-1 text-xs">{title}</p>
    </div>
  );
});
VideoPipFrame.displayName = "VideoPipFrame";

export { VideoPipFrame };
