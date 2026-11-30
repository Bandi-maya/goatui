"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface ThemeSwatch {
  id: string;
  label: string;
  /** Data-driven preview colors: [background, sidebar, accent]. */
  colors: [string, string, string];
}

export interface ThemeSwatchPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  themes?: ThemeSwatch[];
  value?: string;
  defaultValue?: string;
  onSelect?: (id: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_THEMES: ThemeSwatch[] = [
  { id: "daybreak", label: "Daybreak", colors: ["hsl(0 0% 100%)", "hsl(220 14% 96%)", "hsl(221 83% 53%)"] },
  { id: "meadow", label: "Meadow", colors: ["hsl(0 0% 100%)", "hsl(150 14% 95%)", "hsl(160 84% 39%)"] },
  { id: "ember", label: "Ember", colors: ["hsl(0 0% 100%)", "hsl(35 20% 95%)", "hsl(38 92% 50%)"] },
  { id: "midnight", label: "Midnight", colors: ["hsl(224 20% 10%)", "hsl(224 22% 14%)", "hsl(221 83% 60%)"] },
];

function MiniPreview({ colors, className }: { colors: [string, string, string]; className?: string }) {
  const [bg, side, accent] = colors;
  return (
    <div className={cn("flex h-16 w-full overflow-hidden rounded-lg border border-border", className)} style={{ backgroundColor: bg }} aria-hidden>
      <div className="w-1/3 p-1.5" style={{ backgroundColor: side }}>
        <div className="mb-1 h-1.5 w-3/4 rounded-full" style={{ backgroundColor: accent }} />
        <div className="mb-1 h-1 w-full rounded-full bg-foreground/10" />
        <div className="h-1 w-2/3 rounded-full bg-foreground/10" />
      </div>
      <div className="flex-1 p-1.5">
        <div className="mb-1 h-1.5 w-1/2 rounded-full bg-foreground/15" />
        <div className="h-3 w-3/4 rounded" style={{ backgroundColor: accent, opacity: 0.25 }} />
      </div>
    </div>
  );
}

const ThemeSwatchPicker = React.forwardRef<HTMLDivElement, ThemeSwatchPickerProps>(
  ({ themes = DEFAULT_THEMES, value, defaultValue = DEFAULT_THEMES[0].id, onSelect, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [internal, setInternal] = React.useState(defaultValue);
    const [hovered, setHovered] = React.useState<string | null>(null);
    const active = value ?? internal;
    const previewTheme = themes.find((t) => t.id === (hovered ?? active)) ?? themes[0];

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <p className="text-sm font-semibold tracking-tight">Theme</p>
        <div className="mt-3 rounded-xl border border-border bg-muted/30 p-3">
          <MiniPreview colors={previewTheme.colors} />
          <p className="mt-1.5 text-center text-[11px] text-muted-foreground">{previewTheme.label} preview</p>
        </div>
        <div role="radiogroup" aria-label="Theme" className="mt-3 grid grid-cols-4 gap-2">
          {themes.map((t) => {
            const isActive = t.id === active;
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                onClick={() => { setInternal(t.id); onSelect?.(t.id); }}
                onMouseEnter={() => setHovered(t.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(t.id)}
                onBlur={() => setHovered(null)}
                className="group relative rounded-xl p-1 text-center"
              >
                <span className={cn("relative block overflow-hidden rounded-lg border-2 transition-colors", isActive ? "border-primary" : "border-transparent group-hover:border-border")}>
                  <MiniPreview colors={t.colors} className="h-10 rounded-md border-0" />
                  {isActive ? (
                    <motion.span
                      initial={reduce ? false : { scale: 0.6 }}
                      animate={{ scale: 1 }}
                      transition={reduce ? { duration: 0 } : SPRING}
                      className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground"
                    >
                      <CheckIcon className="h-2.5 w-2.5" />
                    </motion.span>
                  ) : null}
                </span>
                <span className={cn("mt-1 block text-[11px]", isActive ? "font-medium text-foreground" : "text-muted-foreground")}>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);
ThemeSwatchPicker.displayName = "ThemeSwatchPicker";

export { ThemeSwatchPicker };
