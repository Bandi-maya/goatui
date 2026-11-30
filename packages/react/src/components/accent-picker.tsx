"use client";

import * as React from "react";
import { resolveTarget, type ThemeTarget } from "../lib/theme-kit";
import { cn } from "../lib/utils";

export interface AccentOption {
  id: string;
  label: string;
  /** HSL triplet such as "217 91% 60%". */
  hsl: string;
  /** Foreground HSL triplet for text on the accent. Default white. */
  foreground?: string;
}

const DEFAULT_ACCENTS: readonly AccentOption[] = [
  { id: "blue", label: "Blue", hsl: "217 91% 60%" },
  { id: "teal", label: "Teal", hsl: "173 80% 30%" },
  { id: "green", label: "Green", hsl: "142 71% 35%" },
  { id: "amber", label: "Amber", hsl: "38 92% 50%", foreground: "25 15% 12%" },
  { id: "red", label: "Red", hsl: "0 72% 50%" },
];

export interface AccentPickerProps {
  accents?: readonly AccentOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Element that gets --goat-primary and --goat-ring. Defaults to the document root. */
  target?: ThemeTarget;
  className?: string;
}

/** Swatch row that sets the primary and ring tokens. */
function AccentPicker({ accents = DEFAULT_ACCENTS, value, defaultValue, onValueChange, target, className }: AccentPickerProps) {
  const [inner, setInner] = React.useState(defaultValue ?? accents[0]?.id);
  const cur = value ?? inner;
  React.useEffect(() => {
    const a = accents.find((x) => x.id === cur);
    const el = resolveTarget(target);
    if (!a || !el) return;
    el.style.setProperty("--goat-primary", a.hsl);
    el.style.setProperty("--goat-ring", a.hsl);
    el.style.setProperty("--goat-primary-foreground", a.foreground ?? "0 0% 100%");
  }, [cur, accents, target]);
  return (
    <div role="radiogroup" aria-label="Accent color" className={cn("flex flex-wrap gap-1", className)}>
      {accents.map((a) => (
        <button key={a.id} type="button" role="radio" aria-checked={a.id === cur} aria-label={a.label} onClick={() => { if (value === undefined) setInner(a.id); onValueChange?.(a.id); }} className="flex size-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span className={cn("size-8 rounded-full border-2 transition-transform active:scale-90", a.id === cur ? "scale-110 border-foreground" : "border-transparent")} style={{ background: `hsl(${a.hsl})` }} />
        </button>
      ))}
    </div>
  );
}

export { AccentPicker };
