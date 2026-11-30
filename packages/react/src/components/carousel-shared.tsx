"use client";

/* Shared internals for the gallery/carousel family. Not exported from the package index. */

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface CarouselSlide {
  /** Image URL. */
  src: string;
  /** Accessible alt text. */
  alt: string;
  /** Primary caption. */
  title?: string;
  /** Secondary caption / category. */
  tag?: string;
}

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const mod = (n: number, m: number) => ((n % m) + m) % m;
export const pad2 = (n: number) => String(n).padStart(2, "0");

export const SPRING = { type: "spring", stiffness: 380, damping: 32, mass: 0.8 } as const;
export const SOFT = { type: "spring", stiffness: 200, damping: 26, mass: 0.9 } as const;

/** Spring transition that collapses to instant when the user prefers reduced motion. */
export function useT(base: Record<string, unknown> = SPRING) {
  const reduce = useReducedMotion();
  return (reduce ? { duration: 0 } : base) as never;
}

/** Hide scrollbars on snap tracks while keeping scroll (replaces cf-noscroll). */
export const noScrollBar =
  "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden";

/** Round icon button that reads from theme tokens. */
export function CircleBtn({
  onClick,
  label,
  children,
  className,
  disabled,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted active:scale-95 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40",
        className
      )}
    >
      {children}
    </button>
  );
}

/** Dot indicators; the active dot stretches into a pill. */
export function Dots({
  count,
  index,
  onPick,
}: {
  count: number;
  index: number;
  onPick: (i: number) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-1.5" role="tablist" aria-label="Slides">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          role="tab"
          aria-selected={i === index}
          aria-label={`Go to slide ${i + 1}`}
          onClick={() => onPick(i)}
          className={cn(
            "h-1.5 rounded-full transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
            i === index ? "w-5 bg-primary" : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
          )}
        />
      ))}
    </div>
  );
}

/* Inline icons (16px default, currentColor) so the package stays icon-library free. */

type IconProps = React.SVGAttributes<SVGSVGElement> & { size?: number };

function base({ size = 16, ...props }: IconProps, path: React.ReactNode) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {path}
    </svg>
  );
}

export const ChevronLeftIcon = (p: IconProps) => base(p, <path d="m14 6-6 6 6 6" />);
export const ChevronRightIcon = (p: IconProps) => base(p, <path d="m10 6 6 6-6 6" />);
export const ChevronUpIcon = (p: IconProps) => base(p, <path d="m6 14 6-6 6 6" />);
export const ChevronDownIcon = (p: IconProps) => base(p, <path d="m6 10 6 6 6-6" />);
export const PlayIcon = (p: IconProps) => base(p, <path d="M7 5v14l12-7z" fill="currentColor" stroke="none" />);
export const PauseIcon = (p: IconProps) =>
  base(p, <><path d="M8 5v14" /><path d="M16 5v14" /></>);
export const XIcon = (p: IconProps) => base(p, <><path d="M6 6l12 12" /><path d="M18 6 6 18" /></>);
export const HeartIcon = (p: IconProps) =>
  base(p, <path d="M12 20s-7-4.5-9-9c-1.2-2.7.4-6 3.7-6 2 0 3.6 1.2 5.3 3.4C13.7 7 15.3 5 17.3 5c3.3 0 4.9 3.3 3.7 6-2 4.5-9 9-9 9z" />);
export const ZoomIcon = (p: IconProps) =>
  base(
    p,
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
      <path d="M11 8v6" />
      <path d="M8 11h6" />
    </>
  );
export const MoveIcon = (p: IconProps) =>
  base(
    p,
    <>
      <path d="M12 2v20" />
      <path d="M2 12h20" />
      <path d="m15 19-3 3-3-3" />
      <path d="m19 9 3 3-3 3" />
      <path d="m5 9-3 3 3 3" />
      <path d="m9 5 3-3 3 3" />
    </>
  );
export const DragHandleIcon = (p: IconProps) =>
  base(p, <><circle cx="9" cy="6" r="1" fill="currentColor" stroke="none" /><circle cx="15" cy="6" r="1" fill="currentColor" stroke="none" /><circle cx="9" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="15" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="9" cy="18" r="1" fill="currentColor" stroke="none" /><circle cx="15" cy="18" r="1" fill="currentColor" stroke="none" /></>);

/** Controlled/uncontrolled index state shared by carousels. */
export function useCarouselIndex(
  count: number,
  opts: { index?: number; defaultIndex?: number; onIndexChange?: (i: number) => void; wrap?: boolean }
) {
  const { index, defaultIndex = 0, onIndexChange, wrap = false } = opts;
  const [inner, setInner] = React.useState(clamp(defaultIndex, 0, Math.max(0, count - 1)));
  const current = count === 0 ? 0 : clamp(index ?? inner, 0, count - 1);
  const go = React.useCallback(
    (i: number) => {
      if (count === 0) return;
      const next = wrap ? mod(i, count) : clamp(i, 0, count - 1);
      if (index === undefined) setInner(next);
      if (next !== current) onIndexChange?.(next);
    },
    [count, index, current, onIndexChange, wrap]
  );
  return [current, go] as const;
}
