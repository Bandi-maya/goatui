import * as React from "react";
import { cn } from "../lib/utils";
import { formatClock } from "./audio-utils";

export interface VideoSeekPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Position on the seek bar, 0 to 1. Place this inside a relatively positioned wrapper the width of the bar. */
  fraction: number;
  /** Seconds at that position. */
  time: number;
  /** Thumbnail for that time. Without it only the time shows. */
  thumbnailSrc?: string;
  visible?: boolean;
  /** Chapter title shown under the thumbnail. */
  label?: string;
}

/** Thumbnail bubble above the seek bar. It follows the pointer and stays inside the bar at both ends, without measuring. */
const VideoSeekPreview = React.forwardRef<HTMLDivElement, VideoSeekPreviewProps>(({ fraction, time, thumbnailSrc, visible = true, label, className, style, ...props }, ref) => {
  const f = Number.isFinite(fraction) ? Math.min(1, Math.max(0, fraction)) : 0;
  if (!visible) return null;
  return (
    <div ref={ref} role="img" aria-label={`Preview at ${formatClock(time)}${label ? `, ${label}` : ""}`} className={cn("pointer-events-none absolute bottom-full mb-2 w-32 overflow-hidden rounded-lg border border-border bg-card text-center shadow-sm", className)} style={{ left: `${f * 100}%`, transform: `translateX(-${f * 100}%)`, ...style }} {...props}>
      {thumbnailSrc && <img src={thumbnailSrc} alt="" className="aspect-video w-full object-cover" />}
      <div className="px-1 py-0.5 text-xs tabular-nums">{formatClock(time)}</div>
      {label && <div className="truncate px-1 pb-0.5 text-[11px] text-muted-foreground">{label}</div>}
    </div>
  );
});
VideoSeekPreview.displayName = "VideoSeekPreview";

export { VideoSeekPreview };
