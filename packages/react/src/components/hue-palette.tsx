"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const mod = (n: number, m: number) => ((n % m) + m) % m;

function hsl2hex(h: number, s: number, l: number) {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const to = (x: number) => Math.round(x * 255).toString(16).padStart(2, "0");
  return `#${to(f(0))}${to(f(8))}${to(f(4))}`;
}

export interface HuePaletteProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Hue 0..360. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (hue: number) => void;
  /** Show the hero swatch and the five related tones. */
  showPalette?: boolean;
  saturation?: number;
  lightness?: number;
  "aria-label": string;
}

/** Hue wheel as a slider: a spectrum rail, a hero swatch with the hex value, and five related tones that follow. */
const HuePalette = React.forwardRef<HTMLDivElement, HuePaletteProps>(
  ({ value, defaultValue = 22, onValueChange, showPalette = true, saturation = 72, lightness = 56, className, "aria-label": ariaLabel, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const h = clamp(value ?? inner, 0, 360);
    const [active, setActive] = React.useState(false);
    const track = React.useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const spring = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 520, damping: 22, mass: 0.7 } as const);
    const set = (n: number) => {
      const next = clamp(Math.round(n), 0, 360);
      if (next === h) return;
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    const fromX = (x: number) => {
      const r = track.current?.getBoundingClientRect();
      if (!r || r.width === 0) return;
      set(clamp((x - r.left) / r.width, 0, 1) * 360);
    };
    const stops = Array.from({ length: 13 }, (_, i) => `hsl(${i * 30} ${saturation}% ${lightness}%)`).join(",");
    const swatches = [-40, -20, 0, 20, 40].map((d) => mod(h + d, 360));
    const hex = hsl2hex(h, saturation, lightness);
    return (
      <div ref={ref} className={cn("w-full max-w-xs", className)} {...props}>
        {showPalette && (
          <div className="mb-3 flex h-16 items-end justify-between rounded-lg p-2 text-white" style={{ backgroundColor: `hsl(${h} ${saturation}% ${lightness}%)` }}>
            <span className="text-sm font-semibold tabular-nums">{hex}</span>
            <small className="text-xs tabular-nums opacity-80">{h}°</small>
          </div>
        )}
        <div
          ref={track}
          className="relative h-11 touch-none"
          onPointerDown={(e) => {
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            setActive(true);
            fromX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (e.buttons) fromX(e.clientX);
          }}
          onPointerUp={() => setActive(false)}
          onPointerCancel={() => setActive(false)}
        >
          <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full" style={{ background: `linear-gradient(90deg,${stops})` }} />
          <motion.button
            type="button"
            role="slider"
            aria-label={ariaLabel}
            aria-valuemin={0}
            aria-valuemax={360}
            aria-valuenow={h}
            aria-valuetext={`${h} degrees, ${hex}`}
            className="absolute top-1/2 -ml-[11px] -mt-[11px] size-[22px] rounded-full border-2 border-card shadow-sm after:absolute after:-inset-3 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            style={{ backgroundColor: `hsl(${h} ${saturation}% ${lightness}%)` }}
            initial={false}
            animate={{ left: `${(h / 360) * 100}%`, scale: active ? 1.2 : 1 }}
            transition={spring}
            onKeyDown={(e) => {
              const map: Record<string, number> = { ArrowRight: h + 2, ArrowUp: h + 2, ArrowLeft: h - 2, ArrowDown: h - 2, PageUp: h + 10, PageDown: h - 10, Home: 0, End: 360 };
              if (!(e.key in map)) return;
              e.preventDefault();
              set(map[e.key]);
            }}
          />
        </div>
        {showPalette && (
          <div className="mt-2 flex justify-center gap-2" aria-hidden="true">
            {swatches.map((sh, i) => (
              <motion.i
                key={i}
                className="block size-6 rounded-md"
                initial={false}
                animate={{ backgroundColor: `hsl(${sh} ${saturation}% ${i === 2 ? lightness : Math.min(100, lightness + 6)}%)`, y: i === 2 ? -4 : 0 }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260 - i * 20, damping: 24 }}
              />
            ))}
          </div>
        )}
      </div>
    );
  }
);
HuePalette.displayName = "HuePalette";

export { HuePalette };
