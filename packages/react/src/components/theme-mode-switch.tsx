"use client";

import * as React from "react";
import { ChoiceGroup, resolveTarget, type ThemeTarget } from "../lib/theme-kit";

export type ThemeMode = "light" | "dark" | "system";

export interface ThemeModeSwitchProps {
  value?: ThemeMode;
  defaultValue?: ThemeMode;
  onValueChange?: (mode: ThemeMode) => void;
  /** Element that gets or loses the dark class. Defaults to the document root. */
  target?: ThemeTarget;
  className?: string;
}

/** Light, Dark or System switch. Toggles the dark class on the target; System follows the OS setting live. */
function ThemeModeSwitch({ value, defaultValue = "system", onValueChange, target, className }: ThemeModeSwitchProps) {
  const [inner, setInner] = React.useState<ThemeMode>(defaultValue);
  const mode = value ?? inner;
  React.useEffect(() => {
    const el = resolveTarget(target);
    if (!el) return;
    const mq = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    const apply = () => el.classList.toggle("dark", mode === "dark" || (mode === "system" && !!mq?.matches));
    apply();
    if (mode !== "system" || !mq) return;
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, [mode, target]);
  return (
    <ChoiceGroup
      label="Color mode"
      className={className}
      value={mode}
      onChange={(m) => { if (value === undefined) setInner(m); onValueChange?.(m); }}
      options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }, { value: "system", label: "System" }]}
    />
  );
}

export { ThemeModeSwitch };
