"use client";

import * as React from "react";
import { ChoiceGroup, resolveTarget, type ThemeTarget } from "../lib/theme-kit";

export type Density = "compact" | "comfortable" | "spacious";

export interface DensityToggleProps {
  value?: Density;
  defaultValue?: Density;
  onValueChange?: (density: Density) => void;
  /** Element that gets data-density. Defaults to the document root. */
  target?: ThemeTarget;
  className?: string;
}

/** Compact, comfortable or spacious. Writes data-density on the target so styles can respond. */
function DensityToggle({ value, defaultValue = "comfortable", onValueChange, target, className }: DensityToggleProps) {
  const [inner, setInner] = React.useState<Density>(defaultValue);
  const d = value ?? inner;
  React.useEffect(() => { resolveTarget(target)?.setAttribute("data-density", d); }, [d, target]);
  return (
    <ChoiceGroup label="Density" className={className} value={d} onChange={(n) => { if (value === undefined) setInner(n); onValueChange?.(n); }} options={[{ value: "compact", label: "Compact" }, { value: "comfortable", label: "Comfortable" }, { value: "spacious", label: "Spacious" }]} />
  );
}

export { DensityToggle };
