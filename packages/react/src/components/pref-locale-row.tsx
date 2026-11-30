import * as React from "react";
import { cn } from "../lib/utils";

export interface PrefChoice { value: string; label: string }
export interface PrefLocaleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  languages: readonly PrefChoice[];
  regions: readonly PrefChoice[];
  language: string;
  region: string;
  onLanguageChange?: (value: string) => void;
  onRegionChange?: (value: string) => void;
  /** Example of how dates and numbers will look, shown under the selects. */
  preview?: string;
}

const sel = "min-h-9 w-full rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Language and region selects side by side. Native selects, so mobile pickers and type-ahead work. */
const PrefLocaleRow = React.forwardRef<HTMLDivElement, PrefLocaleRowProps>(({ languages, regions, language, region, onLanguageChange, onRegionChange, preview, className, ...props }, ref) => {
  const uid = React.useId();
  return (
    <div ref={ref} className={cn("grid gap-2", className)} {...props}>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="grid gap-1"><label htmlFor={`${uid}-l`} className="text-sm font-medium">Language</label>
          <select id={`${uid}-l`} value={language} onChange={(e) => onLanguageChange?.(e.target.value)} className={sel}>{languages.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}</select></div>
        <div className="grid gap-1"><label htmlFor={`${uid}-r`} className="text-sm font-medium">Region</label>
          <select id={`${uid}-r`} value={region} onChange={(e) => onRegionChange?.(e.target.value)} className={sel}>{regions.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}</select></div>
      </div>
      {preview && <p className="text-xs text-muted-foreground">{preview}</p>}
    </div>
  );
});
PrefLocaleRow.displayName = "PrefLocaleRow";
export { PrefLocaleRow };
