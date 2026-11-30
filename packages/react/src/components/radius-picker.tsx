"use client";

import * as React from "react";
import { ChoiceGroup, resolveTarget, type ThemeTarget } from "../lib/theme-kit";

export interface RadiusPickerProps {
  /** Radius choices in rem. Default 0, 0.5, 1, 1.5. */
  options?: readonly number[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (rem: number) => void;
  /** Element that gets --goat-radius. Defaults to the document root. */
  target?: ThemeTarget;
  className?: string;
}

/** Picks the corner radius token. Each option shows a corner of that radius and sets --goat-radius. */
function RadiusPicker({ options = [0, 0.5, 1, 1.5], value, defaultValue = 1, onValueChange, target, className }: RadiusPickerProps) {
  const [inner, setInner] = React.useState(defaultValue);
  const v = value ?? inner;
  React.useEffect(() => { resolveTarget(target)?.style.setProperty("--goat-radius", `${v}rem`); }, [v, target]);
  return (
    <ChoiceGroup
      label="Corner radius"
      className={className}
      value={String(v)}
      onChange={(s) => { const n = Number(s); if (value === undefined) setInner(n); onValueChange?.(n); }}
      options={options.map((o) => ({ value: String(o), label: o === 0 ? "Sharp" : `${o}rem` }))}
      renderExtra={(o) => <span aria-hidden="true" className="size-4 border-t-2 border-l-2 border-current" style={{ borderTopLeftRadius: `${Number(o.value) * 10}px` }} />}
    />
  );
}

export { RadiusPicker };
