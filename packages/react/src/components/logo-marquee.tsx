"use client";

import * as React from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface LogoMarqueeItem {
  name: string;
  icon?: React.ReactNode;
}

function Chip({ item }: { item: LogoMarqueeItem }) {
  return (
    <li className="flex flex-none items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground">
      <span className="inline-flex h-4 w-4 items-center justify-center text-muted-foreground [&>svg]:h-4 [&>svg]:w-4" aria-hidden="true">
        {item.icon ?? <span className="block h-3 w-3 rounded-full bg-muted-foreground/50" />}
      </span>
      {item.name}
    </li>
  );
}

interface MarqueeRowProps {
  items: readonly LogoMarqueeItem[];
  reverse?: boolean;
  playing: boolean;
  speed: number;
}

function MarqueeRow({ items, reverse, playing, speed }: MarqueeRowProps) {
  const reduce = useReducedMotion();
  const set = React.useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const vel = React.useRef(1);
  const hover = React.useRef(false);
  const grab = React.useRef<{ x: number; px: number } | null>(null);
  useAnimationFrame((_, dt) => {
    if (reduce || grab.current) return;
    const W = set.current?.offsetWidth ?? 0;
    if (!W) return;
    const target = !playing ? 0 : hover.current ? 0.2 : 1;
    vel.current += (target - vel.current) * Math.min(1, dt / 220);
    let nx = x.get() + (reverse ? 1 : -1) * speed * vel.current * (dt / 1000);
    if (nx <= -W) nx += W;
    if (nx > 0) nx -= W;
    x.set(nx);
  });
  return (
    <div
      className={cn("overflow-hidden", reduce && "overflow-x-auto")}
      onPointerEnter={() => (hover.current = true)}
      onPointerLeave={() => (hover.current = false)}
      onPointerDown={(e) => {
        if (reduce) return;
        grab.current = { x: e.clientX, px: x.get() };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const g = grab.current;
        const W = set.current?.offsetWidth ?? 1;
        if (g) x.set((((g.px + e.clientX - g.x) % W) - W) % W);
      }}
      onPointerUp={() => (grab.current = null)}
      onPointerCancel={() => (grab.current = null)}
    >
      <motion.div className="flex w-max cursor-grab active:cursor-grabbing" style={{ x }}>
        <ul ref={set} className="flex flex-none gap-3 pr-3">
          {items.map((it, i) => (
            <Chip key={`${it.name}-${i}`} item={it} />
          ))}
        </ul>
        <ul aria-hidden="true" className="flex flex-none gap-3 pr-3">
          {items.map((it, i) => (
            <Chip key={`${it.name}-dup-${i}`} item={it} />
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

export interface LogoMarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  items: readonly LogoMarqueeItem[];
  /** Scroll speed in px/s. Default 48. */
  speed?: number;
  /** Show a second rail scrolling the other way. Default true. */
  counterFlow?: boolean;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  "aria-label": string;
}

/** Two counter-rotating rails; hovering eases them to a crawl and you can drag to fling. */
const LogoMarquee = React.forwardRef<HTMLDivElement, LogoMarqueeProps>(
  ({ items, speed = 48, counterFlow = true, playing, defaultPlaying = true, onPlayingChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultPlaying);
    const isPlaying = playing ?? inner;
    const toggle = () => {
      if (playing === undefined) setInner(!isPlaying);
      onPlayingChange?.(!isPlaying);
    };
    return (
      <div ref={ref} role="group" aria-label={ariaLabel} className={cn("w-full max-w-lg rounded-xl border border-border bg-card p-4", className)} {...props}>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{ariaLabel}</span>
          <button
            type="button"
            aria-pressed={!isPlaying}
            aria-label={isPlaying ? "Pause marquee" : "Play marquee"}
            onClick={toggle}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isPlaying ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            )}
          </button>
        </div>
        <div className="flex flex-col gap-3">
          <MarqueeRow items={items} playing={isPlaying} speed={speed} />
          {counterFlow && <MarqueeRow items={items} playing={isPlaying} speed={speed} reverse />}
        </div>
      </div>
    );
  }
);
LogoMarquee.displayName = "LogoMarquee";

export { LogoMarquee };
