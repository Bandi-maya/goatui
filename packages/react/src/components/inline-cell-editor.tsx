"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface InlineCellEditorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value: string;
  /** Called with the new value on Enter or blur. Not called when unchanged or invalid. */
  onCommit: (value: string) => void;
  onCancel?: () => void;
  /** Return an error message to block the commit. */
  validate?: (value: string) => string | undefined;
  type?: "text" | "number";
  label?: string;
  placeholder?: string;
  /** Text shown in read mode for an empty value. */
  emptyLabel?: string;
  disabled?: boolean;
  /** Start in edit mode. */
  defaultEditing?: boolean;
  /** Show Save and Cancel buttons while editing. */
  actions?: boolean;
  saveLabel?: string;
  cancelLabel?: string;
}

/** Table cell that edits in place. Double-click, Enter or F2 starts editing. Enter saves, Escape cancels, and blur saves. */
const InlineCellEditor = React.forwardRef<HTMLDivElement, InlineCellEditorProps>(
  ({ value, onCommit, onCancel, validate, type = "text", label = "Cell", placeholder, emptyLabel = "Empty", disabled = false, defaultEditing = false, actions = false, saveLabel = "Save", cancelLabel = "Cancel", className, ...props }, ref) => {
    const [editing, setEditing] = React.useState(defaultEditing);
    const [draft, setDraft] = React.useState(value);
    const [error, setError] = React.useState<string | undefined>();
    const input = React.useRef<HTMLInputElement | null>(null);
    const done = React.useRef(false);
    React.useEffect(() => { if (editing) { input.current?.focus(); input.current?.select(); } }, [editing]);
    const start = () => { if (disabled) return; done.current = false; setDraft(value); setError(undefined); setEditing(true); };
    const commit = () => {
      if (done.current) return;
      const err = validate?.(draft);
      if (err) { setError(err); return; }
      done.current = true;
      setEditing(false);
      if (draft !== value) onCommit(draft);
    };
    const cancel = () => { done.current = true; setEditing(false); setError(undefined); onCancel?.(); };
    if (!editing) {
      return (
        <div ref={ref} className={className} {...props}>
          <button type="button" aria-label={`Edit ${label}`} disabled={disabled} onDoubleClick={start} onClick={(e) => { if (e.detail === 0) start(); }} onKeyDown={(e) => { if (e.key === "Enter" || e.key === "F2") { e.preventDefault(); start(); } }}
            className={cn("w-full rounded px-1.5 py-0.5 text-left hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:hover:bg-transparent", !value && "text-muted-foreground")}>
            {value || emptyLabel}
          </button>
        </div>
      );
    }
    return (
      <div ref={ref} className={cn("grid gap-0.5", className)} {...props}>
        <input ref={input} type={type} value={draft} placeholder={placeholder} aria-label={label} aria-invalid={error ? true : undefined} aria-describedby={error ? "cell-err" : undefined}
          onChange={(e) => { setDraft(e.target.value); setError(undefined); }}
          onBlur={commit}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); commit(); } if (e.key === "Escape") { e.preventDefault(); cancel(); } }}
          className={cn("w-full rounded border bg-background px-1.5 py-0.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring", error ? "border-destructive" : "border-border")} />
        {actions ? (
          <span className="flex gap-1.5 pt-0.5">
            <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={commit} className="rounded bg-primary px-2 py-0.5 text-xs text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{saveLabel}</button>
            <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={cancel} className="rounded border border-border px-2 py-0.5 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{cancelLabel}</button>
          </span>
        ) : null}
        {error ? <span id="cell-err" role="alert" className="text-xs text-destructive">{error}</span> : null}
      </div>
    );
  }
);
InlineCellEditor.displayName = "InlineCellEditor";
export { InlineCellEditor };
