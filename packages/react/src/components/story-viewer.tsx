"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface Story {
  id: string;
  content: React.ReactNode;
  /** Seconds on screen. Defaults to the viewer's duration. */
  duration?: number;
}

export interface StoryViewerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  stories: Story[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (i: number) => void;
  /** Called after the last story ends. */
  onComplete?: () => void;
  onClose?: () => void;
  /** Default seconds per story. */
  duration?: number;
  /** Stops the timer. */
  paused?: boolean;
  closeLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
}

/** Full-height story player with segmented progress bars, tap zones and auto-advance. The timer is off when the user prefers reduced motion. */
const StoryViewer = React.forwardRef<HTMLDivElement, StoryViewerProps>(
  ({ stories, index, defaultIndex = 0, onIndexChange, onComplete, onClose, duration = 5, paused = false, closeLabel = "Close", previousLabel = "Previous story", nextLabel = "Next story", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultIndex);
    const i = Math.min(stories.length - 1, index ?? inner);
    const [reduced, setReduced] = React.useState(false);
    React.useEffect(() => {
      setReduced(typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
    }, []);
    const go = React.useCallback((n: number) => {
      if (n >= stories.length) { onComplete?.(); return; }
      const k = Math.max(0, n);
      setInner(k);
      onIndexChange?.(k);
    }, [stories.length, onComplete, onIndexChange]);
    const secs = stories[i]?.duration ?? duration;
    React.useEffect(() => {
      if (paused || reduced || !stories[i]) return;
      const t = setTimeout(() => go(i + 1), secs * 1000);
      return () => clearTimeout(t);
    }, [i, paused, reduced, secs, go, stories]);
    if (!stories.length) return null;
    return (
      <div ref={ref} role="group" aria-roledescription="story viewer" aria-label={`Story ${i + 1} of ${stories.length}`} className={cn("relative overflow-hidden rounded-2xl bg-foreground text-background", className)} {...props}>
        <div className="absolute inset-x-3 top-3 z-10 flex gap-1" aria-hidden>
          {stories.map((s, k) => (
            <span key={s.id} data-bar={k < i ? "done" : k === i ? "active" : "todo"} className="h-1 flex-1 overflow-hidden rounded-full bg-background/30">
              <span
                className="block h-full origin-left rounded-full bg-background"
                style={k === i && !reduced ? { animation: `goat-story ${secs}s linear forwards`, animationPlayState: paused ? "paused" : "running" } : { transform: k <= i ? "scaleX(1)" : "scaleX(0)" }}
              />
            </span>
          ))}
        </div>
        <style>{`@keyframes goat-story{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
        {onClose ? <button type="button" aria-label={closeLabel} onClick={onClose} className="absolute right-3 top-6 z-20 rounded-full px-2 py-1 text-lg leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">×</button> : null}
        <div className="grid h-full min-h-72 place-items-center p-6" aria-live="polite">{stories[i].content}</div>
        <button type="button" aria-label={previousLabel} disabled={i === 0} onClick={() => go(i - 1)} className="absolute inset-y-0 left-0 z-10 w-1/3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring" />
        <button type="button" aria-label={nextLabel} onClick={() => go(i + 1)} className="absolute inset-y-0 right-0 z-10 w-1/3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring" />
      </div>
    );
  }
);
StoryViewer.displayName = "StoryViewer";
export { StoryViewer };
