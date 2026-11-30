"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EnvVar {
  name: string;
  value: string;
  /** Mask the value until revealed. */
  secret?: boolean;
}

export interface EnvVarTableProps {
  vars: readonly EnvVar[];
  onChange?: (vars: EnvVar[]) => void;
  className?: string;
}

const NAME_RE = /^[A-Z_][A-Z0-9_]*$/;

/** Editable environment variable table. Add validates the name (upper case, digits, underscore) and rejects duplicates. Secrets stay masked until revealed. */
function EnvVarTable({ vars, onChange, className }: EnvVarTableProps) {
  const [rows, setRows] = React.useState<EnvVar[]>([...vars]);
  const [shown, setShown] = React.useState<Set<string>>(new Set());
  const [name, setName] = React.useState("");
  const [value, setValue] = React.useState("");
  const [err, setErr] = React.useState("");
  const uid = React.useId();
  const commit = (next: EnvVar[]) => { setRows(next); onChange?.(next); };
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    if (!NAME_RE.test(n)) return setErr("Use upper case letters, digits and underscores, not starting with a digit.");
    if (rows.some((r) => r.name === n)) return setErr(`${n} already exists.`);
    commit([...rows, { name: n, value, secret: /KEY|SECRET|TOKEN|PASSWORD/.test(n) }]);
    setName(""); setValue(""); setErr("");
  };
  return (
    <div className={cn("w-full", className)}>
      <div className="overflow-x-auto rounded-2xl border border-border">
        <table className="w-full text-left text-sm text-foreground">
          <caption className="sr-only">Environment variables</caption>
          <thead className="bg-muted text-muted-foreground"><tr><th scope="col" className="px-3 py-2">Name</th><th scope="col" className="px-3 py-2">Value</th><th scope="col" className="px-3 py-2"><span className="sr-only">Actions</span></th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={3} className="px-3 py-4 text-center text-muted-foreground">No variables yet.</td></tr>}
            {rows.map((r) => (
              <tr key={r.name} className="border-t border-border">
                <th scope="row" className="px-3 py-2 font-mono text-xs">{r.name}</th>
                <td className="px-3 py-2 font-mono text-xs">{r.secret && !shown.has(r.name) ? "••••••••" : r.value}</td>
                <td className="px-1 py-1 text-right whitespace-nowrap">
                  {r.secret && <button type="button" aria-label={`${shown.has(r.name) ? "Hide" : "Reveal"} ${r.name}`} onClick={() => setShown((s) => { const n = new Set(s); n.has(r.name) ? n.delete(r.name) : n.add(r.name); return n; })} className="min-h-11 rounded-lg px-3 text-xs hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{shown.has(r.name) ? "Hide" : "Reveal"}</button>}
                  <button type="button" aria-label={`Remove ${r.name}`} onClick={() => commit(rows.filter((x) => x.name !== r.name))} className="min-h-11 rounded-lg px-3 text-xs text-destructive hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <form onSubmit={add} className="mt-2 flex flex-wrap gap-2">
        <label htmlFor={`${uid}-n`} className="sr-only">Variable name</label>
        <input id={`${uid}-n`} value={name} onChange={(e) => setName(e.target.value)} placeholder="NAME" aria-invalid={!!err} aria-describedby={err ? `${uid}-e` : undefined} className="min-h-11 min-w-0 flex-1 rounded-xl border border-input bg-background px-3 font-mono text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        <label htmlFor={`${uid}-v`} className="sr-only">Variable value</label>
        <input id={`${uid}-v`} value={value} onChange={(e) => setValue(e.target.value)} placeholder="value" className="min-h-11 min-w-0 flex-1 rounded-xl border border-input bg-background px-3 font-mono text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        <button type="submit" className="min-h-11 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Add</button>
      </form>
      {err && <p id={`${uid}-e`} role="alert" className="mt-1 text-sm text-destructive">{err}</p>}
    </div>
  );
}

export { EnvVarTable };
