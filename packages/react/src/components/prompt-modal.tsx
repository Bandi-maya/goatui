"use client";

import * as React from "react";
import { ModalShell, modalBtnGhost, modalBtnPrimary, useControllable } from "../lib/modal-core";

export interface PromptModalProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  label: string;
  placeholder?: string;
  defaultValue?: string;
  submitLabel?: string;
  cancelLabel?: string;
  /** Return an error message to block the submit, or nothing when the value is valid. */
  validate?: (value: string) => string | undefined;
  onSubmit: (value: string) => void;
  className?: string;
}

/** Asks for one line of text, with validation, then returns it through onSubmit. */
function PromptModal({ open, defaultOpen, onOpenChange, title, description, label, placeholder, defaultValue = "", submitLabel = "Save", cancelLabel = "Cancel", validate, onSubmit, className }: PromptModalProps) {
  const [isOpen, set] = useControllable(open, defaultOpen, onOpenChange);
  const [value, setValue] = React.useState(defaultValue);
  const [error, setError] = React.useState<string>();
  const id = React.useId();
  React.useEffect(() => {
    if (isOpen) (setValue(defaultValue), setError(undefined));
  }, [isOpen, defaultValue]);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = value.trim() ? validate?.(value) : "This field is required";
    if (msg) return setError(msg);
    onSubmit(value.trim());
    set(false);
  };
  return (
    <ModalShell open={isOpen} onOpenChange={set} title={title} description={description} className={className}>
      <form onSubmit={submit} noValidate className="mt-4 space-y-4">
        <div className="space-y-1.5">
          <label htmlFor={id} className="text-sm font-medium">{label}</label>
          <input
            id={id}
            autoFocus
            value={value}
            placeholder={placeholder}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-err` : undefined}
            onChange={(e) => (setValue(e.target.value), setError(undefined))}
            className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-destructive"
          />
          {error && <p id={`${id}-err`} role="alert" className="text-xs text-destructive">{error}</p>}
        </div>
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button type="button" className={modalBtnGhost} onClick={() => set(false)}>{cancelLabel}</button>
          <button type="submit" className={modalBtnPrimary}>{submitLabel}</button>
        </div>
      </form>
    </ModalShell>
  );
}
PromptModal.displayName = "PromptModal";

export { PromptModal };
