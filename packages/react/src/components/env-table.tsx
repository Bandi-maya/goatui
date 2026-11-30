"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EnvVar { key: string; value: string; /** Mask the value until revealed. Defaults to true for keys containing KEY, SECRET, TOKEN or PASSWORD. */ secret?: boolean }

export interface EnvTableProps extends React.HTMLAttributes<HTMLDivElement> {
  vars: EnvVar[];
  /** Called with the value when Copy is pressed. Defaults to the clipboard. */
  onCopyValue?: (key: string, value: string) => void;
}

const isSecret = (v: EnvVar) => v.secret ?? /KEY|SECRET|TOKEN|PASSWORD/i.test(v.key);

/** An environment variable table. Secret values are masked and stay out of the DOM until you press Show; each row copies its value. */
const EnvTable = React.forwardRef<HTMLDivElement, EnvTableProps>(({ vars, onCopyValue, className, ...props }, ref) => {
  const [shown, setShown] = React.useState<Set<string>>(new Set());
  const [copied, setCopied] = React.useState<string | null>(null);
  const btn = "inline-flex h-11 items-center rounded-full px-3 text-xs font-medium text-muted-foreground active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("w-[34rem] max-w-full overflow-x-auto rounded-2xl border border-border bg-card", className)} {...props}>
      <table className="w-full border-collapse text-left font-mono text-xs">
        <thead><tr className="border-b border-border text-muted-foreground"><th scope="col" className="px-4 py-2 font-medium">Name</th><th scope="col" className="px-4 py-2 font-medium">Value</th><th scope="col" className="px-2 py-2"><span className="sr-only">Actions</span></th></tr></thead>
        <tbody>
          {vars.map((v) => {
            const hidden = isSecret(v) && !shown.has(v.key);
            return (
              <tr key={v.key} className="border-b border-border/60 last:border-0">
                <th scope="row" className="whitespace-nowrap px-4 py-1 font-medium text-foreground">{v.key}</th>
                <td className="max-w-48 truncate px-4 py-1 text-muted-foreground">{hidden ? "••••••••" : v.value}</td>
                <td className="whitespace-nowrap px-2 py-1 text-right">
                  {isSecret(v) && <button type="button" aria-pressed={!hidden} aria-label={(hidden ? "Show " : "Hide ") + v.key} onClick={() => setShown((s) => { const n = new Set(s); n.has(v.key) ? n.delete(v.key) : n.add(v.key); return n; })} className={btn}>{hidden ? "Show" : "Hide"}</button>}
                  <button type="button" aria-label={"Copy " + v.key} onClick={() => { onCopyValue ? onCopyValue(v.key, v.value) : navigator.clipboard?.writeText(v.value); setCopied(v.key); setTimeout(() => setCopied(null), 1200); }} className={btn}>{copied === v.key ? "Copied" : "Copy"}</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
});
EnvTable.displayName = "EnvTable";

export { EnvTable };
