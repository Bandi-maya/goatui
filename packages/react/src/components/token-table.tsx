"use client";

import * as React from "react";
import { useCopy } from "../lib/theme-kit";
import { cn } from "../lib/utils";

export interface TokenRow {
  name: string;
  value: string;
  /** Short note such as the group. */
  description?: string;
}

export interface TokenTableProps {
  tokens: readonly TokenRow[];
  /** Shows a filter field. Default true. */
  filterable?: boolean;
  /** Draws a swatch for values that are HSL triplets or hex colors. Default true. */
  swatches?: boolean;
  className?: string;
}

const swatchColor = (v: string) => (/^#[0-9a-f]{3,8}$/i.test(v) ? v : /^\d+(\.\d+)?\s+\d+(\.\d+)?%\s+\d+(\.\d+)?%$/.test(v) ? `hsl(${v})` : null);

/** Searchable token table; Copy puts the CSS variable name on the clipboard. */
function TokenTable({ tokens, filterable = true, swatches = true, className }: TokenTableProps) {
  const [q, setQ] = React.useState("");
  const { copied, copy } = useCopy();
  const rows = tokens.filter((t) => `${t.name} ${t.value} ${t.description ?? ""}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className={cn("w-full", className)}>
      {filterable && <input type="search" aria-label="Filter tokens" placeholder="Filter tokens" value={q} onChange={(e) => setQ(e.target.value)} className="mb-2 min-h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />}
      <div className="overflow-x-auto rounded-2xl border border-border">
        <table className="w-full text-left text-sm text-foreground">
          <caption className="sr-only">Design tokens</caption>
          <thead className="bg-muted text-muted-foreground"><tr><th scope="col" className="px-3 py-2">Token</th><th scope="col" className="px-3 py-2">Value</th><th scope="col" className="px-3 py-2"><span className="sr-only">Copy</span></th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={3} className="px-3 py-4 text-center text-muted-foreground">No tokens match.</td></tr>}
            {rows.map((t) => {
              const c = swatches ? swatchColor(t.value) : null;
              return (
                <tr key={t.name} className="border-t border-border">
                  <th scope="row" className="px-3 py-2 font-mono text-xs font-medium">{t.name}</th>
                  <td className="px-3 py-2"><span className="inline-flex items-center gap-2">{c && <span aria-hidden="true" className="size-4 rounded border border-border" style={{ background: c }} />}<span className="font-mono text-xs">{t.value}</span></span></td>
                  <td className="px-1 py-1 text-right"><button type="button" aria-label={`Copy ${t.name}`} onClick={() => copy(t.name)} className="min-h-11 rounded-lg px-3 text-xs font-medium hover:bg-muted active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{copied === t.name ? "Copied" : "Copy"}</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p role="status" className="sr-only">{copied ? `Copied ${copied}` : ""}</p>
    </div>
  );
}

export { TokenTable };
