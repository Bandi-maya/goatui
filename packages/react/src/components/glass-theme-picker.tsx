"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassThemeOption { id: string; label: string; /** Any CSS colour for the dot. Supplied by you. */ color: string }

export interface GlassThemePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  themes: readonly GlassThemeOption[];
  theme?: string;
  defaultTheme?: string;
  onThemeChange?: (id: string) => void;
  mode?: "dark" | "light";
  defaultMode?: "dark" | "light";
  /** Shows the dark and light toggle when set. */
  onModeChange?: (mode: "dark" | "light") => void;
}

/** Theme and mode picker on a glass lens. Themes are native radios, mode is a pair of toggle buttons. */
export function GlassThemePicker({ themes, theme, defaultTheme, onThemeChange, mode, defaultMode = "dark", onModeChange, className, ...props }: GlassThemePickerProps) {
  const [t, setT] = useControllable<string>(theme, defaultTheme ?? themes[0]?.id ?? "", onThemeChange);
  const [m, setM] = useControllable<"dark" | "light">(mode, defaultMode, onModeChange);
  const name = React.useId();
  return (
    <GlassSurface radius={18} className={cn("inline-block max-w-full", className)}>
      <div className="space-y-2 p-3" {...props}>
        <fieldset className="m-0 min-w-0 border-0 p-0">
          <legend className="sr-only">Theme</legend>
          <div className="flex flex-wrap gap-1">
            {themes.map((x) => (
              <label key={x.id} className={cn("relative flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-3 text-sm", x.id === t ? "border-white bg-white/20 font-semibold" : "border-white/20")}>
                <input type="radio" name={name} checked={x.id === t} onChange={() => setT(x.id)} className="peer absolute inset-0 size-full cursor-pointer opacity-0" />
                <span aria-hidden="true" className="size-3.5 rounded-full border border-white/40" style={{ background: x.color }} />
                {x.label}
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full peer-focus-visible:ring-2 peer-focus-visible:ring-white/80" />
              </label>
            ))}
          </div>
        </fieldset>
        {onModeChange && (
          <div role="group" aria-label="Mode" className="flex gap-1">
            {(["dark", "light"] as const).map((k) => (
              <button key={k} type="button" aria-pressed={m === k} onClick={() => setM(k)} className={cn("min-h-11 flex-1 rounded-full border px-4 text-sm", glassFocus, m === k ? "border-white bg-white/20 font-semibold" : "border-white/20")}>
                {k === "dark" ? "Dark" : "Light"}
              </button>
            ))}
          </div>
        )}
      </div>
    </GlassSurface>
  );
}
