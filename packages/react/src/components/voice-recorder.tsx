"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconButton, formatTime, useControllable } from "../lib/media-utils";

export type RecorderState = "idle" | "recording" | "paused" | "done";

export interface VoiceRecorderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  state?: RecorderState;
  defaultState?: RecorderState;
  onStateChange?: (state: RecorderState) => void;
  /** Input level bars from 0 to 1, fed by the host. Shown while recording. */
  levels?: readonly number[];
  /** Called with the length in seconds when the user stops. */
  onComplete?: (seconds: number) => void;
  onDiscard?: () => void;
  /** Stop on its own after this many seconds. */
  maxSeconds?: number;
}

/** A voice recorder UI. The host owns the microphone and feeds levels in. */
const VoiceRecorder = React.forwardRef<HTMLDivElement, VoiceRecorderProps>(({ state, defaultState = "idle", onStateChange, levels = [], onComplete, onDiscard, maxSeconds, className, ...props }, ref) => {
  const [st, setSt] = useControllable<RecorderState>(state, defaultState, onStateChange);
  const [secs, setSecs] = React.useState(0);
  const secsRef = React.useRef(0);
  secsRef.current = secs;
  React.useEffect(() => {
    if (st !== "recording") return;
    const id = window.setInterval(() => setSecs((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [st]);
  const stop = React.useCallback(() => {
    setSt("done");
    onComplete?.(secsRef.current);
  }, [setSt, onComplete]);
  React.useEffect(() => {
    if (st === "recording" && maxSeconds && secs >= maxSeconds) stop();
  }, [secs, st, maxSeconds, stop]);
  const discard = () => {
    setSecs(0);
    setSt("idle");
    onDiscard?.();
  };
  const label = { idle: "Ready", recording: "Recording", paused: "Paused", done: "Recorded" }[st];
  return (
    <div ref={ref} role="group" aria-label="Voice recorder" className={cn("w-full max-w-[360px] rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-md", className)} {...props}>
      <div className="flex items-center justify-between">
        <span role="status" className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <i aria-hidden="true" className={cn("size-2 rounded-full", st === "recording" ? "bg-destructive animate-pulse motion-reduce:animate-none" : "bg-muted-foreground")} />
          {label}
        </span>
        <time className="text-2xl font-semibold tabular-nums">{formatTime(secs)}</time>
      </div>
      <div aria-hidden="true" className="my-3 flex h-12 items-center justify-center gap-0.5">
        {(levels.length ? levels : Array.from({ length: 24 }, () => 0.08)).map((l, i) => (
          <i key={i} className={cn("w-1 rounded-full", st === "recording" ? "bg-primary" : "bg-border")} style={{ height: `${Math.max(8, Math.min(1, st === "recording" ? l : 0.08) * 100)}%` }} />
        ))}
      </div>
      <div className="flex items-center justify-center gap-3">
        {st === "idle" ? <IconButton icon="mic" label="Start recording" tone="solid" className="size-14 bg-destructive text-destructive-foreground" onClick={() => { setSecs(0); setSt("recording"); }} /> : null}
        {st === "recording" ? (
          <>
            <IconButton icon="pause" label="Pause recording" onClick={() => setSt("paused")} />
            <IconButton icon="stop" label="Stop recording" tone="solid" className="size-14" onClick={stop} />
          </>
        ) : null}
        {st === "paused" ? (
          <>
            <IconButton icon="mic" label="Resume recording" tone="solid" className="size-14 bg-destructive text-destructive-foreground" onClick={() => setSt("recording")} />
            <IconButton icon="stop" label="Stop recording" onClick={stop} />
          </>
        ) : null}
        {st === "done" ? <IconButton icon="trash" label="Discard recording" onClick={discard} /> : null}
      </div>
    </div>
  );
});
VoiceRecorder.displayName = "VoiceRecorder";

export { VoiceRecorder };
