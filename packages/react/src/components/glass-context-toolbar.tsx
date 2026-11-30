"use client";

import * as React from "react";
import { GlassPanel } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassToolbarTool {
  id: string;
  label: string;
  /** SVG path data in a 16 by 16 box. */
  path: string;
}

export interface GlassContextToolbarProps {
  tools: readonly GlassToolbarTool[];
  /** Accessible name for the toolbar. */
  label: string;
  pressed?: readonly string[];
  defaultPressed?: readonly string[];
  onPressedChange?: (ids: string[]) => void;
  className?: string;
}

/** Row of toggle tools on a glass lens. Left and Right arrows move focus; each tool is aria-pressed. */
function GlassContextToolbar({ tools, label, pressed, defaultPressed = [], onPressedChange, className }: GlassContextToolbarProps) {
  const [inner, setInner] = React.useState<string[]>([...defaultPressed]);
  const on = pressed ?? inner;
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const [focusI, setFocusI] = React.useState(0);
  const toggle = (id: string) => {
    const next = on.includes(id) ? on.filter((x) => x !== id) : [...on, id];
    if (pressed === undefined) setInner(next);
    onPressedChange?.(next);
  };
  const move = (i: number) => {
    const n = (i + tools.length) % tools.length;
    setFocusI(n);
    refs.current[n]?.focus();
  };
  return (
    <GlassPanel height={72} radius={36} inset={4} className={cn("max-w-xs", className)}>
      <div role="toolbar" aria-label={label} className="flex w-full justify-center gap-1 text-white">
        {tools.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            aria-label={t.label}
            aria-pressed={on.includes(t.id)}
            tabIndex={i === focusI ? 0 : -1}
            onFocus={() => setFocusI(i)}
            onClick={() => toggle(t.id)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") { e.preventDefault(); move(i + 1); }
              else if (e.key === "ArrowLeft") { e.preventDefault(); move(i - 1); }
              else if (e.key === "Home") { e.preventDefault(); move(0); }
              else if (e.key === "End") { e.preventDefault(); move(tools.length - 1); }
            }}
            className={cn("flex size-11 items-center justify-center rounded-full transition-[background-color,transform] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on.includes(t.id) ? "bg-white/30" : "hover:bg-white/10")}
          >
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={t.path} /></svg>
          </button>
        ))}
      </div>
    </GlassPanel>
  );
}

export { GlassContextToolbar };
