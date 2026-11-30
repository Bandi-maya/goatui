import * as React from "react";
import { cn } from "../lib/utils";

export interface PrefConnectedAppRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  name: string;
  scopes?: readonly string[];
  /** Display text such as "Connected Oct 12". */
  connected?: string;
  iconSrc?: string;
  onRevoke?: () => void;
}

/** Connected app with its permissions. Revoke asks once more before calling onRevoke. Escape or Cancel backs out. */
const PrefConnectedAppRow = React.forwardRef<HTMLDivElement, PrefConnectedAppRowProps>(({ name, scopes = [], connected, iconSrc, onRevoke, className, ...props }, ref) => {
  const [confirm, setConfirm] = React.useState(false);
  const b = "min-h-8 cursor-pointer rounded-md border border-border px-3 text-xs font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("flex items-start gap-3 py-3", className)} onKeyDown={(e) => { if (e.key === "Escape") setConfirm(false); }} {...props}>
      {iconSrc ? <img src={iconSrc} alt="" className="size-9 rounded-lg" /> : <span aria-hidden className="grid size-9 place-items-center rounded-lg bg-muted text-sm font-semibold">{name.slice(0, 1).toUpperCase()}</span>}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{name}</p>
        {connected && <p className="text-xs text-muted-foreground">{connected}</p>}
        {scopes.length > 0 ? <ul className="mt-1 flex flex-wrap gap-1">{scopes.map((s) => <li key={s} className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{s}</li>)}</ul> : <p className="mt-1 text-xs text-muted-foreground">No special access.</p>}
      </div>
      {onRevoke && (confirm ? (
        <div className="flex gap-1" role="group" aria-label={`Revoke ${name}?`}>
          <button type="button" autoFocus onClick={() => { setConfirm(false); onRevoke(); }} className={cn(b, "border-destructive text-destructive")}>Confirm revoke</button>
          <button type="button" onClick={() => setConfirm(false)} className={b}>Cancel</button>
        </div>
      ) : <button type="button" aria-label={`Revoke access for ${name}`} onClick={() => setConfirm(true)} className={b}>Revoke</button>)}
    </div>
  );
});
PrefConnectedAppRow.displayName = "PrefConnectedAppRow";
export { PrefConnectedAppRow };
