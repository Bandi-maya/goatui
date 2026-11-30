"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface MobileSearchProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onSubmit"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (v: string) => void;
  /** Called on Enter or when a recent search is chosen. */
  onSubmit?: (v: string) => void;
  recents?: string[];
  onClearRecents?: () => void;
  onRemoveRecent?: (v: string) => void;
  placeholder?: string;
  recentsLabel?: string;
  clearLabel?: string;
  /** Always show the recents, not only when the field is empty and focused. */
  alwaysShowRecents?: boolean;
}

/** Search field with a list of recent searches that shows while the field is empty. */
const MobileSearch = React.forwardRef<HTMLDivElement, MobileSearchProps>(
  ({ value, defaultValue = "", onValueChange, onSubmit, recents = [], onClearRecents, onRemoveRecent, placeholder = "Search", recentsLabel = "Recent searches", clearLabel = "Clear all", alwaysShowRecents = false, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const [focus, setFocus] = React.useState(false);
    const v = value ?? inner;
    const set = (n: string) => { setInner(n); onValueChange?.(n); };
    const show = recents.length > 0 && v === "" && (focus || alwaysShowRecents);
    return (
      <div ref={ref} className={cn("grid gap-2", className)} onFocus={() => setFocus(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocus(false); }} {...props}>
        <div role="search" className="flex items-center gap-2 rounded-full bg-muted px-4">
          <span aria-hidden className="text-muted-foreground">⌕</span>
          <input type="search" value={v} placeholder={placeholder} aria-label={placeholder} onChange={(e) => set(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && v.trim()) onSubmit?.(v.trim()); }}
            className="h-10 min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground" />
          {v ? <button type="button" aria-label="Clear search" onClick={() => set("")} className="text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">×</button> : null}
        </div>
        {show ? (
          <section aria-label={recentsLabel} className="grid gap-1">
            <div className="flex items-center justify-between px-1 text-xs text-muted-foreground">
              <h3 className="font-medium">{recentsLabel}</h3>
              {onClearRecents ? <button type="button" onClick={onClearRecents} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{clearLabel}</button> : null}
            </div>
            <ul>
              {recents.map((r) => (
                <li key={r} className="flex items-center">
                  <button type="button" onClick={() => { set(r); onSubmit?.(r); }} className="flex-1 rounded-md px-2 py-2 text-left text-sm text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{r}</button>
                  {onRemoveRecent ? <button type="button" aria-label={`Remove ${r}`} onClick={() => onRemoveRecent(r)} className="px-2 text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">×</button> : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    );
  }
);
MobileSearch.displayName = "MobileSearch";
export { MobileSearch };
