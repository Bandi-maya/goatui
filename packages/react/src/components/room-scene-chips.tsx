"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/iot-utils";

export interface RoomScene {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

export interface RoomSceneChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "defaultValue"> {
  scenes: readonly RoomScene[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string | null) => void;
}

/** Single-choice scene chips. Arrow keys move the selection. */
const RoomSceneChips = React.forwardRef<HTMLDivElement, RoomSceneChipsProps>(({ scenes, value, defaultValue = null, onValueChange, className, ...props }, ref) => {
  const [sel, setSel] = useControllable<string | null>(value, defaultValue, onValueChange);
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const active = Math.max(0, scenes.findIndex((s) => s.id === sel));
  const move = (to: number) => {
    const i = (to + scenes.length) % scenes.length;
    setSel(scenes[i].id);
    refs.current[i]?.focus();
  };
  return (
    <div ref={ref} role="radiogroup" aria-label="Scenes" className={cn("flex flex-wrap gap-2", className)} {...props}>
      {scenes.map((s, i) => {
        const checked = s.id === sel;
        return (
          <button
            key={s.id}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setSel(s.id)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); move(i + 1); }
              else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); move(i - 1); }
            }}
            className={cn("inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-transform active:scale-[0.96]", checked ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-card-foreground", focusRing)}
          >
            {s.icon ? <span aria-hidden="true">{s.icon}</span> : null}
            {s.label}
          </button>
        );
      })}
    </div>
  );
});
RoomSceneChips.displayName = "RoomSceneChips";

export { RoomSceneChips };
