"use client";

import * as React from "react";
import { cn } from "./utils";

/** Element that receives theme changes. Defaults to the document root. */
export type ThemeTarget = HTMLElement | React.RefObject<HTMLElement | null> | null | undefined;

export function resolveTarget(t: ThemeTarget): HTMLElement | null {
  if (t && typeof (t as HTMLElement).style !== "undefined") return t as HTMLElement;
  if (t && "current" in t && t.current) return t.current;
  return typeof document === "undefined" ? null : document.documentElement;
}

export function hexToRgb(hex: string): [number, number, number] | null {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  let h = m[1];
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function lum([r, g, b]: [number, number, number]) {
  const f = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

/** WCAG contrast ratio of two hex colors, or null when either is invalid. */
export function contrastRatio(a: string, b: string): number | null {
  const x = hexToRgb(a), y = hexToRgb(b);
  if (!x || !y) return null;
  const [hi, lo] = [lum(x), lum(y)].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
}

/** Copies text; reports success for a short time. */
export function useCopy() {
  const [done, setDone] = React.useState<string | null>(null);
  const copy = React.useCallback(async (text: string) => {
    try { await navigator.clipboard?.writeText(text); } catch { /* clipboard blocked */ }
    setDone(text);
    window.setTimeout(() => setDone((d) => (d === text ? null : d)), 1500);
  }, []);
  return { copied: done, copy };
}

export interface ChoiceOption<T extends string> {
  value: T;
  label: string;
}

/** Radio group with roving arrow keys, used by the picker components. */
export function ChoiceGroup<T extends string>({ label, options, value, onChange, className, renderExtra }: { label: string; options: readonly ChoiceOption<T>[]; value: T; onChange: (v: T) => void; className?: string; renderExtra?: (o: ChoiceOption<T>) => React.ReactNode }) {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const pick = (i: number) => {
    const n = (i + options.length) % options.length;
    onChange(options[n].value);
    refs.current[n]?.focus();
  };
  return (
    <div role="radiogroup" aria-label={label} className={cn("flex flex-wrap gap-1 rounded-2xl border border-border bg-card p-1", className)}>
      {options.map((o, i) => (
        <button
          key={o.value}
          ref={(el) => { refs.current[i] = el; }}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          tabIndex={o.value === value ? 0 : -1}
          onClick={() => onChange(o.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); pick(i + 1); }
            else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); pick(i - 1); }
          }}
          className={cn("inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium transition-[background-color,transform] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", o.value === value ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted")}
        >
          {renderExtra?.(o)}
          {o.label}
        </button>
      ))}
    </div>
  );
}
