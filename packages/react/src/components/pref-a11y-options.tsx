import * as React from "react";
import { cn } from "../lib/utils";

export interface PrefA11yOption { id: string; label: string; description?: string; checked: boolean; disabled?: boolean }
export interface PrefA11yOptionsProps extends Omit<React.HTMLAttributes<HTMLFieldSetElement>, "onChange"> {
  options: readonly PrefA11yOption[];
  onChange: (id: string, checked: boolean) => void;
  legend?: string;
}

/** Accessibility toggles in one fieldset. Each is a native checkbox with role switch, so Space toggles and screen readers say on or off. */
const PrefA11yOptions = React.forwardRef<HTMLFieldSetElement, PrefA11yOptionsProps>(({ options, onChange, legend = "Accessibility", className, ...props }, ref) => (
  <fieldset ref={ref} className={cn("m-0 grid min-w-0 max-w-md divide-y divide-border border-0 p-0", className)} {...props}>
    <legend className="mb-2 text-sm font-semibold">{legend}</legend>
    {options.map((o) => (
      <label key={o.id} className={cn("flex cursor-pointer items-start justify-between gap-4 py-3", o.disabled && "cursor-not-allowed opacity-60")}>
        <span className="min-w-0"><span className="block text-sm font-medium">{o.label}</span>{o.description && <span className="block text-xs text-muted-foreground">{o.description}</span>}</span>
        <input type="checkbox" role="switch" checked={o.checked} disabled={o.disabled} onChange={(e) => onChange(o.id, e.target.checked)} className="mt-0.5 size-5 shrink-0 cursor-pointer" />
      </label>
    ))}
  </fieldset>
));
PrefA11yOptions.displayName = "PrefA11yOptions";
export { PrefA11yOptions };
