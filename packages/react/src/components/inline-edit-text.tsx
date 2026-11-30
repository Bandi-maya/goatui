"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DiPencil } from "./data-inputs-shared";

export interface InlineEditTextProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
}

const InlineEditText = React.forwardRef<HTMLDivElement, InlineEditTextProps>(
  ({ className, value, defaultValue = "Untitled project", onChange, placeholder = "Click to edit", label, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const [draft, setDraft] = React.useState("");
    const [editing, setEditing] = React.useState(false);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const current = value ?? inner;

    React.useEffect(() => {
      if (editing) inputRef.current?.select();
    }, [editing]);

    const save = () => {
      const next = draft.trim() || current;
      if (value === undefined) setInner(next);
      onChange?.(next);
      setEditing(false);
    };
    const cancel = () => setEditing(false);

    return (
      <div ref={ref} className={cn("w-full max-w-full", className)} {...props}>
        {label && <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</span>}
        {editing ? (
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => {
              if (e.key === "Enter") { e.preventDefault(); save(); }
              else if (e.key === "Escape") { e.preventDefault(); cancel(); }
            }}
            aria-label="Edit text"
            className="w-full rounded-sm border-b-2 border-primary bg-transparent px-0 py-0.5 text-sm font-semibold text-foreground outline-none"
          />
        ) : (
          <button
            type="button"
            onClick={() => { setDraft(current); setEditing(true); }}
            className="group flex min-h-9 w-full items-center gap-1.5 rounded-sm px-0 py-0.5 text-left text-sm font-semibold text-foreground transition-colors hover:text-primary"
            aria-label={`Edit: ${current}`}
          >
            <span className={cn("min-w-0 flex-1 truncate", !current && "font-normal text-muted-foreground")}>
              {current || placeholder}
            </span>
            <DiPencil size={12} className="shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
          </button>
        )}
      </div>
    );
  }
);
InlineEditText.displayName = "InlineEditText";

export { InlineEditText };
