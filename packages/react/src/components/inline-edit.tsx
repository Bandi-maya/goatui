"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface InlineEditProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: string;
  defaultValue?: string;
  /** Called with the new text when the edit is saved. */
  onValueChange?: (value: string) => void;
  placeholder?: string;
  /** Accessible name of the field being edited. */
  label?: string;
  /** Return an error message to block saving. */
  validate?: (value: string) => string | undefined;
}

/** Text that turns into an input on click or Enter. Enter saves, Escape cancels, blur saves. */
const InlineEdit = React.forwardRef<HTMLDivElement, InlineEditProps>(
  ({ value, defaultValue = "", onValueChange, placeholder = "Click to edit", label = "Value", validate, className, ...props }, ref) => {
    const [v, setV] = useControllable(value, defaultValue, onValueChange);
    const [editing, setEditing] = React.useState(false);
    const [draft, setDraft] = React.useState(v);
    const [error, setError] = React.useState<string>();
    const input = React.useRef<HTMLInputElement>(null);
    const trigger = React.useRef<HTMLButtonElement>(null);
    React.useEffect(() => {
      if (editing) input.current?.select();
    }, [editing]);
    const save = () => {
      const msg = validate?.(draft);
      if (msg) return setError(msg);
      setError(undefined);
      setEditing(false);
      if (draft !== v) setV(draft);
      requestAnimationFrame(() => trigger.current?.focus());
    };
    const cancel = () => {
      setError(undefined);
      setEditing(false);
      requestAnimationFrame(() => trigger.current?.focus());
    };
    return (
      <div ref={ref} className={cn("inline-block", className)} {...props}>
        {editing ? (
          <>
            <input
              ref={input}
              aria-label={label}
              aria-invalid={error ? true : undefined}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={save}
              onKeyDown={(e) => {
                if (e.key === "Enter") save();
                if (e.key === "Escape") {
                  e.preventDefault();
                  cancel();
                }
              }}
              className={cn("h-11 rounded-xl border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", error ? "border-destructive" : "border-input")}
            />
            {error && (
              <p role="alert" className="mt-1 text-xs text-destructive">
                {error}
              </p>
            )}
          </>
        ) : (
          <button
            ref={trigger}
            type="button"
            aria-label={`Edit ${label}: ${v || placeholder}`}
            onClick={() => {
              setDraft(v);
              setEditing(true);
            }}
            className={cn("min-h-11 rounded-xl px-3 text-left text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", v ? "text-foreground" : "text-muted-foreground")}
          >
            {v || placeholder}
          </button>
        )}
      </div>
    );
  }
);
InlineEdit.displayName = "InlineEdit";
export { InlineEdit };
