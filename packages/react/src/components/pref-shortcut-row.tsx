import * as React from "react";
import { cn } from "../lib/utils";
import { prefKeyCombo } from "./pref-utils";

export interface PrefShortcutRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  label: string;
  /** Current combo, such as "Ctrl+K". Empty means unassigned. */
  combo?: string;
  /** Called with the new combo after Rebind and a key press. */
  onRebind?: (combo: string) => void;
  onReset?: () => void;
  /** Shown when the host finds the combo is taken. */
  conflict?: string;
}

/** Shortcut row. Rebind listens for one key press: Escape cancels, a lone modifier is ignored. Reset shows when a handler is given and a combo is set. */
const PrefShortcutRow = React.forwardRef<HTMLDivElement, PrefShortcutRowProps>(({ label, combo = "", onRebind, onReset, conflict, className, ...props }, ref) => {
  const [capturing, setCapturing] = React.useState(false);
  const keys = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!capturing) return;
    e.preventDefault(); e.stopPropagation();
    if (e.key === "Escape") { setCapturing(false); return; }
    const c = prefKeyCombo(e);
    if (c) { setCapturing(false); onRebind?.(c); }
  };
  return (
    <div ref={ref} className={cn("flex flex-wrap items-center gap-3 py-2", className)} {...props}>
      <p className="min-w-0 flex-1 text-sm">{label}</p>
      <div className="flex items-center gap-1" aria-live="polite">
        {combo ? combo.split("+").map((k, i) => <kbd key={i} className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-xs">{k}</kbd>) : <span className="text-xs text-muted-foreground">Not set</span>}
      </div>
      {onRebind && <button type="button" aria-label={`${capturing ? "Press new keys for" : "Rebind"} ${label}`} onClick={() => setCapturing((c) => !c)} onKeyDown={keys} onBlur={() => setCapturing(false)}
        className="min-h-8 cursor-pointer rounded-md border border-border px-3 text-xs font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{capturing ? "Press keys..." : "Rebind"}</button>}
      {onReset && combo && <button type="button" aria-label={`Reset ${label}`} onClick={onReset} className="min-h-8 cursor-pointer rounded-md px-2 text-xs text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Reset</button>}
      {conflict && <p role="alert" className="basis-full text-xs text-destructive">{conflict}</p>}
    </div>
  );
});
PrefShortcutRow.displayName = "PrefShortcutRow";
export { PrefShortcutRow };
