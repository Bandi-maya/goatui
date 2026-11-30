import * as React from "react";
import { cn } from "../lib/utils";
import { tone as toneColor, clamp, type GoatTone } from "../lib/gallery-utils";

export interface RingItem {
  id: string;
  label: string;
  value: number;
  max?: number;
  tone?: GoatTone;
}

export interface RadialRingGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  rings: RingItem[];
  size?: number;
  /** Show the label list beside the rings. */
  legend?: boolean;
  /** Content in the middle. */
  center?: React.ReactNode;
}

const DEFAULT_TONES: GoatTone[] = ["primary", "success", "warning", "destructive"];

/** Concentric progress rings, outermost first, with an optional legend. Each ring is a progressbar for assistive tech. */
const RadialRingGroup = React.forwardRef<HTMLDivElement, RadialRingGroupProps>(
  ({ rings, size = 160, legend = true, center, className, ...props }, ref) => {
    const stroke = 10;
    const gap = 4;
    return (
      <div ref={ref} className={cn("flex flex-wrap items-center gap-5", className)} {...props}>
        <div className="relative shrink-0" style={{ width: size, height: size }}>
          <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden className="-rotate-90">
            {rings.map((r, i) => {
              const rad = size / 2 - stroke / 2 - i * (stroke + gap);
              if (rad <= 0) return null;
              const c = 2 * Math.PI * rad;
              const f = clamp(r.value / (r.max ?? 100), 0, 1);
              return (
                <g key={r.id}>
                  <circle cx={size / 2} cy={size / 2} r={rad} fill="none" stroke={toneColor("muted-foreground", 0.18)} strokeWidth={stroke} />
                  <circle data-ring={r.id} cx={size / 2} cy={size / 2} r={rad} fill="none" stroke={toneColor(r.tone ?? DEFAULT_TONES[i % DEFAULT_TONES.length])} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={`${c * f} ${c}`} className="transition-[stroke-dasharray] duration-500 motion-reduce:transition-none" />
                </g>
              );
            })}
          </svg>
          {center ? <div className="absolute inset-0 grid place-items-center text-center text-sm font-semibold">{center}</div> : null}
        </div>
        <ul className={cn("grid gap-2 text-sm", !legend && "sr-only")}>
          {rings.map((r, i) => (
            <li key={r.id} role="progressbar" aria-label={r.label} aria-valuenow={r.value} aria-valuemin={0} aria-valuemax={r.max ?? 100} className="flex items-center gap-2">
              <span aria-hidden className="size-2.5 rounded-full" style={{ background: toneColor(r.tone ?? DEFAULT_TONES[i % DEFAULT_TONES.length]) }} />
              <span className="text-muted-foreground">{r.label}</span>
              <span className="ml-auto pl-3 font-medium text-foreground">{r.value}{r.max ? ` / ${r.max}` : "%"}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
RadialRingGroup.displayName = "RadialRingGroup";
export { RadialRingGroup };
