"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InviteCodeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  code: string;
  used: number;
  /** Maximum uses. Omit for unlimited. */
  max?: number;
  /** Expiry text, such as Expires 12 Dec. */
  expires?: string;
  /** Role given to people who join. */
  role?: string;
  revoked?: boolean;
  onCodeCopy?: (code: string) => void;
  onRevoke?: (code: string) => void;
}

/** An invite code with a copy button, a uses bar and a Revoke button. A full or revoked code is struck through and labelled in words. */
const InviteCodeRow = React.forwardRef<HTMLDivElement, InviteCodeRowProps>(({ code, used, max, expires, role, revoked = false, onCodeCopy, onRevoke, className, ...props }, ref) => {
  const [copied, setCopied] = React.useState(false), full = max !== undefined && used >= max, dead = revoked || full;
  const copy = async () => { try { await navigator.clipboard?.writeText(code); } catch { /* clipboard may be blocked */ } setCopied(true); onCodeCopy?.(code); setTimeout(() => setCopied(false), 1500); };
  return (
    <div ref={ref} className={cn("flex flex-wrap items-center gap-3 rounded-md border border-border bg-card px-3 py-2", className)} {...props}>
      <code className={cn("rounded-md border border-border bg-muted px-2 py-1 text-sm font-semibold tracking-wider text-foreground", dead && "line-through")}>{code}</code>
      <div className="min-w-32 flex-1">
        <p className="text-sm text-foreground tabular-nums">{max !== undefined ? `${used} of ${max} used` : `${used} used, no limit`}{role ? `, joins as ${role}` : ""}</p>
        {max !== undefined && <div role="progressbar" aria-label="Uses" aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.min(used, max)} className="mt-1 h-1.5 overflow-hidden rounded-md bg-muted"><div className="h-full bg-foreground" style={{ width: `${Math.min(used / max, 1) * 100}%` }} /></div>}
        <p className="mt-1 text-xs text-muted-foreground">{revoked ? "Revoked" : full ? "Used up" : expires ?? "Does not expire"}</p>
      </div>
      <button type="button" disabled={dead} onClick={copy} className={cn("min-h-10 rounded-md border border-border px-3 text-sm text-foreground disabled:opacity-40", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{copied ? "Copied" : "Copy"}</button>
      {onRevoke && !revoked && <button type="button" onClick={() => onRevoke(code)} className={cn("min-h-10 rounded-md border border-border px-3 text-sm text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>Revoke</button>}
      <span role="status" className="sr-only">{copied ? `Code ${code} copied` : ""}</span>
    </div>
  );
});
InviteCodeRow.displayName = "InviteCodeRow";

export { InviteCodeRow };
