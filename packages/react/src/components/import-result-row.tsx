"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ImportError { line: number; message: string }
export interface ImportResultRowProps extends React.HTMLAttributes<HTMLDivElement> {
  fileName: string;
  created: number;
  updated: number;
  failed: number;
  errors?: readonly ImportError[];
  /** Time text. */
  finished?: string;
  onDownloadErrors?: () => void;
}

/** The result of a bulk user import. Three counts for created, updated and failed, a total, and a fold-out list of failed lines. A run with failures has a heavier border and says so. */
const ImportResultRow = React.forwardRef<HTMLDivElement, ImportResultRowProps>(({ fileName, created, updated, failed, errors = [], finished, onDownloadErrors, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false), id = React.useId(), total = created + updated + failed;
  const Count = ({ n, label }: { n: number; label: string }) => <div className="text-center"><p className="text-lg font-semibold tabular-nums text-foreground">{n}</p><p className="text-xs text-muted-foreground">{label}</p></div>;
  return (
    <div ref={ref} className={cn("rounded-md bg-card", failed > 0 ? "border-2 border-foreground" : "border border-border", className)} {...props}>
      <div className="flex flex-wrap items-center gap-4 px-3 py-2">
        <div className="min-w-0 flex-1 basis-40"><p className="truncate text-sm font-semibold text-foreground">{fileName}</p><p className="text-xs text-muted-foreground">{total} rows{finished ? `, finished ${finished}` : ""}. {failed > 0 ? `${failed} need attention` : "All rows imported"}</p></div>
        <Count n={created} label="Created" /><Count n={updated} label="Updated" /><Count n={failed} label="Failed" />
        {failed > 0 && <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className={cn("min-h-10 rounded-md border border-border px-3 text-sm text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{open ? "Hide errors" : "Show errors"}</button>}
      </div>
      <div id={id} hidden={!open} className="border-t border-border px-3 py-2">
        <ul className="flex flex-col gap-1 text-sm">{errors.map((e) => <li key={e.line} className="flex gap-3"><span className="w-16 shrink-0 tabular-nums text-muted-foreground">Line {e.line}</span><span className="text-foreground">{e.message}</span></li>)}</ul>
        {onDownloadErrors && <button type="button" onClick={onDownloadErrors} className={cn("mt-2 min-h-10 rounded-md border border-border px-3 text-sm text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>Download error file</button>}
      </div>
    </div>
  );
});
ImportResultRow.displayName = "ImportResultRow";

export { ImportResultRow };
