"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassTextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  hint?: string;
  /** Error text. When set the field is invalid and the text is announced. */
  error?: string;
  /** Class for the glass wrapper. */
  wrapperClassName?: string;
}

/** Text input on a glass lens with a label, a hint and an error state. */
export const GlassTextField = React.forwardRef<HTMLInputElement, GlassTextFieldProps>(
  ({ label, hint, error, id, wrapperClassName, className, ...props }, ref) => {
    const auto = React.useId();
    const fid = id ?? auto;
    const msgId = fid + "-msg";
    return (
      <GlassSurface radius={16} className={cn("p-3.5", wrapperClassName)}>
        <label htmlFor={fid} className="mb-1.5 block text-xs font-medium text-white/80">{label}</label>
        <input
          ref={ref}
          id={fid}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? msgId : undefined}
          className={cn(
            "min-h-11 w-full rounded-xl border bg-white/10 px-3 text-sm text-white placeholder:text-white/40",
            error ? "border-destructive" : "border-white/20",
            glassFocus,
            className
          )}
          {...props}
        />
        {error ? (
          <span id={msgId} role="alert" className="mt-1.5 block text-xs text-destructive">{error}</span>
        ) : hint ? (
          <span id={msgId} className="mt-1.5 block text-xs text-white/60">{hint}</span>
        ) : null}
      </GlassSurface>
    );
  }
);
GlassTextField.displayName = "GlassTextField";
