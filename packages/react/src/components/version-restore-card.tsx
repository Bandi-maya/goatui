"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface VersionRestoreCardProps extends Omit<LoaderBaseProps, "children" | "title"> {
  /** Version name, for example "Draft 4". */
  version: string;
  savedAt: string;
  savedBy: string;
  /** Edits made since this version. Shown in the warning. */
  editsSince: number;
  onRestore: () => void;
  onCancel: () => void;
}

/** Confirm panel for restoring an older version. Cancel gets first focus to avoid accidents. */
export const VersionRestoreCard = React.forwardRef<HTMLDivElement, VersionRestoreCardProps>(({ version, savedAt, savedBy, editsSince, onRestore, onCancel, className, label, ...props }, ref) => {
  const cancel = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => { cancel.current?.focus(); }, []);
  return (
    <div ref={ref} role="alertdialog" aria-modal="false" aria-label={label ?? `Restore ${version}`} onKeyDown={(e) => { if (e.key === "Escape") onCancel(); }} className={cn("box-border grid w-full max-w-sm gap-3 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="grid gap-0.5"><h3 className="m-0 text-sm font-semibold text-foreground">Restore {version}?</h3><p className="m-0 text-xs text-muted-foreground">Saved {savedAt} by {savedBy}</p></div>
      <p className="m-0 text-sm text-foreground">{editsSince === 0 ? "Nothing has changed since this version." : `${editsSince} ${editsSince === 1 ? "edit" : "edits"} made since will be kept in history, but the current document will change.`}</p>
      <div className="flex justify-end gap-2"><button ref={cancel} type="button" onClick={onCancel} className="h-7 appearance-none rounded-md border border-border bg-transparent px-2 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring h-8">Cancel</button><button type="button" onClick={onRestore} className="h-8 appearance-none rounded-md border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground transition-transform active:scale-95 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">Restore</button></div>
    </div>
  );
});
VersionRestoreCard.displayName = "VersionRestoreCard";
