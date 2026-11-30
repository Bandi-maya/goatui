"use client";

import * as React from "react";
import { cn } from "./utils";

/* Internal helpers shared by the media components. Not exported from index.ts. */

export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void): [T, (v: T) => void] {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value !== undefined ? value : inner;
  const set = React.useCallback(
    (v: T) => {
      if (value === undefined) setInner(v);
      onChange?.(v);
    },
    [value, onChange]
  );
  return [current, set];
}

export function useEscape(active: boolean, onEscape: () => void) {
  const ref = React.useRef(onEscape);
  ref.current = onEscape;
  React.useEffect(() => {
    if (!active) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") ref.current();
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [active]);
}

export function useClickOutside(active: boolean, ref: React.RefObject<HTMLElement | null>, onOutside: () => void) {
  const cb = React.useRef(onOutside);
  cb.current = onOutside;
  React.useEffect(() => {
    if (!active) return;
    const h = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) cb.current();
    };
    document.addEventListener("pointerdown", h);
    return () => document.removeEventListener("pointerdown", h);
  }, [active, ref]);
}

export function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = String(s % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${r}` : `${m}:${r}`;
}

export interface PlaybackOptions {
  duration: number;
  time?: number;
  defaultTime?: number;
  onTimeChange?: (time: number) => void;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  /** Advance time by itself while playing. Turn off when the host drives `time`. */
  autoAdvance?: boolean;
}

/** Play state and a clock. Controlled or uncontrolled. Stops at the end. */
export function usePlayback({ duration, time, defaultTime = 0, onTimeChange, playing, defaultPlaying = false, onPlayingChange, autoAdvance = true }: PlaybackOptions) {
  const [t, setT] = useControllable(time, defaultTime, onTimeChange);
  const [isPlaying, setPlaying] = useControllable(playing, defaultPlaying, onPlayingChange);
  const tRef = React.useRef(t);
  tRef.current = t;
  React.useEffect(() => {
    if (!isPlaying || !autoAdvance) return;
    const id = window.setInterval(() => {
      const next = Math.min(duration, tRef.current + 0.25);
      tRef.current = next;
      setT(next);
      if (next >= duration) setPlaying(false);
    }, 250);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, autoAdvance, duration]);
  const seek = (v: number) => setT(Math.min(duration, Math.max(0, v)));
  const toggle = () => {
    if (!isPlaying && t >= duration) setT(0);
    setPlaying(!isPlaying);
  };
  return { time: t, playing: isPlaying, seek, toggle, setPlaying };
}

const paths: Record<string, React.ReactNode> = {
  play: <path d="M8 5v14l11-7z" fill="currentColor" stroke="none" />,
  pause: <path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" stroke="none" />,
  prev: <path d="M7 5v14M19 5v14L9 12z" />,
  next: <path d="M17 5v14M5 5v14l10-7z" />,
  volume: <path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6" />,
  mute: <path d="M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  fullscreen: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  captions: <path d="M4 6h16v12H4zM8 11h3M13 11h3M8 14h3" />,
  mic: <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4" />,
  stop: <path d="M7 7h10v10H7z" fill="currentColor" stroke="none" />,
  trash: <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />,
  shuffle: <path d="M4 7h4l8 10h4M4 17h4l2-2M14 9l2-2h4M18 4l3 3-3 3M18 14l3 3-3 3" />,
  up: <path d="M6 15l6-6 6 6" />,
  down: <path d="M6 9l6 6 6-6" />,
  undo: <path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 8" />,
  redo: <path d="M15 7l5 5-5 5M20 12H10a6 6 0 0 0 0 8" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  download: <path d="M12 4v11m-5-5l5 5 5-5M5 20h14" />,
  print: <path d="M7 9V4h10v5M7 17H4v-7h16v7h-3M7 14h10v6H7z" />,
};

export function Icon({ name, className }: { name: keyof typeof paths | string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cn("size-5", className)}>
      {paths[name] ?? paths.play}
    </svg>
  );
}

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string;
  label: string;
  tone?: "ghost" | "solid";
}

/** 44px icon button with a visible focus ring and a press state. */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(({ icon, label, tone = "ghost", className, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    aria-label={label}
    className={cn(
      "grid size-11 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] active:scale-[0.94] disabled:opacity-40",
      tone === "solid" ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted",
      focusRing,
      className
    )}
    {...props}
  >
    <Icon name={icon} />
  </button>
));
IconButton.displayName = "IconButton";

export interface SeekBarProps {
  value: number;
  max: number;
  onChange: (v: number) => void;
  label: string;
  step?: number;
  format?: (v: number) => string;
  className?: string;
}

/** Native range input styled with tokens. Keyboard and screen reader support comes from the platform. */
export function SeekBar({ value, max, onChange, label, step = 1, format = formatTime, className }: SeekBarProps) {
  return (
    <input
      type="range"
      aria-label={label}
      aria-valuetext={`${format(value)} of ${format(max)}`}
      min={0}
      max={max}
      step={step}
      value={Math.min(value, max)}
      onChange={(e) => onChange(Number(e.target.value))}
      className={cn("h-11 w-full cursor-pointer accent-primary", focusRing, className)}
    />
  );
}
