import * as React from "react";
import { cn } from "../lib/utils";
import { useRovingKeys } from "./creative-utils";

export interface PrefThemeOption { id: string; label: string; /** Data colours for the preview chip, background first. */ swatches: readonly string[] }
export interface PrefThemePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly PrefThemeOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  label?: string;
}

/** Theme choices as swatch cards in one radio group. The name is always visible text, so the swatch is never the only cue. */
const PrefThemePicker = React.forwardRef<HTMLDivElement, PrefThemePickerProps>(({ options, value, defaultValue, onValueChange, label = "Theme", className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? null);
  const current = value ?? inner;
  const onKeyDown = useRovingKeys({ select: true });
  if (options.length === 0) return null;
  const tab = options.some((o) => o.id === current) ? current : options[0].id;
  return (
    <div ref={ref} role="radiogroup" aria-label={label} onKeyDown={onKeyDown} className={cn("flex flex-wrap gap-3", className)} {...props}>
      {options.map((o) => (
        <button key={o.id} type="button" role="radio" data-roving aria-checked={current === o.id} tabIndex={o.id === tab ? 0 : -1} onClick={() => { if (value === undefined) setInner(o.id); onValueChange?.(o.id); }}
          className={cn("w-28 cursor-pointer rounded-xl border bg-card p-2 text-left text-card-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", current === o.id ? "border-primary ring-1 ring-primary" : "border-border hover:bg-muted")}>
          <span aria-hidden className="flex h-14 overflow-hidden rounded-lg border border-border">
            {o.swatches.map((c, i) => <span key={i} style={{ backgroundColor: c }} className={i === 0 ? "flex-[2]" : "flex-1"} />)}
          </span>
          <span className="mt-2 block text-sm font-medium">{o.label}</span>
        </button>
      ))}
    </div>
  );
});
PrefThemePicker.displayName = "PrefThemePicker";
export { PrefThemePicker };
