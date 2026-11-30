"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RenameFileRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Current file name without the extension. */
  name: string;
  /** Extension, kept fixed, for example .pdf. */
  extension: string;
  /** Names already used in this folder, for the clash check. */
  taken?: readonly string[];
  onRename?: (name: string) => void;
}

const F = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A file name that edits in place. The name and extension show as text with a Rename button. Editing keeps the extension fixed at the end, checks for empty names, forbidden characters and a name already in the folder, says why in words, and saves with Enter or Save and cancels with Escape. */
const RenameFileRow = React.forwardRef<HTMLDivElement, RenameFileRowProps>(({ name, extension, taken = [], onRename, className, ...props }, ref) => {
  const [cur, setCur] = React.useState(name), [edit, setEdit] = React.useState(false), [text, setText] = React.useState(name), id = React.useId();
  const t = text.trim(), err = t === "" ? "Enter a name." : /[\\/:*?"<>|]/.test(t) ? "Names cannot use \\ / : * ? \" < > |" : t !== cur && taken.includes(`${t}${extension}`) ? "A file with that name is already here." : "";
  const save = () => { if (err) return; setCur(t); setEdit(false); if (t !== cur) onRename?.(`${t}${extension}`); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      {!edit ? (
        <div className="flex items-center gap-2"><p className="min-w-0 flex-1 break-all text-sm font-semibold text-foreground">{cur}<span className="text-muted-foreground">{extension}</span></p><button type="button" onClick={() => { setText(cur); setEdit(true); }} className={cn("min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground", F)}>Rename</button></div>
      ) : (
        <div>
          <label htmlFor={id} className="sr-only">File name</label>
          <div className="flex items-center gap-2">
            <div className={cn("flex min-h-11 min-w-0 flex-1 items-center rounded-md border-2 px-2", err ? "border-foreground" : "border-border focus-within:border-foreground")}><input id={id} autoFocus value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); save(); } if (e.key === "Escape") setEdit(false); }} aria-invalid={!!err} aria-describedby={`${id}-e`} className="w-full min-w-0 bg-transparent text-sm text-foreground focus-visible:outline-none" /><span className="shrink-0 text-sm text-muted-foreground">{extension}</span></div>
            <button type="button" onClick={save} disabled={!!err} className={cn("min-h-11 shrink-0 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background disabled:border-border disabled:bg-transparent disabled:text-muted-foreground", F)}>Save</button>
            <button type="button" onClick={() => setEdit(false)} className={cn("min-h-11 shrink-0 rounded-md px-1 text-sm text-foreground underline underline-offset-2", F)}>Cancel</button>
          </div>
          <p id={`${id}-e`} className="mt-1 min-h-4 text-xs font-semibold text-foreground" aria-live="polite">{err}</p>
        </div>
      )}
    </div>
  );
});
RenameFileRow.displayName = "RenameFileRow";

export { RenameFileRow };
