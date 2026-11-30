"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassSelectOption { value: string; label: string; disabled?: boolean }

export interface GlassSelectFieldProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label: string;
  options: readonly GlassSelectOption[];
  hint?: string;
  wrapperClassName?: string;
}

/** Native select on a glass lens. Keeps platform behaviour, keyboard and mobile pickers. */
export const GlassSelectField = React.forwardRef<HTMLSelectElement, GlassSelectFieldProps>(
  ({ label, options, hint, id, wrapperClassName, className, ...props }, ref) => {
    const auto = React.useId();
    const fid = id ?? auto;
    return (
      <GlassSurface radius={16} className={cn("p-3.5", wrapperClassName)}>
        <label htmlFor={fid} className="mb-1.5 block text-xs font-medium text-white/80">{label}</label>
        <div className="relative">
          <select
            ref={ref}
            id={fid}
            aria-describedby={hint ? fid + "-hint" : undefined}
            className={cn("min-h-11 w-full appearance-none rounded-xl border border-white/20 bg-white/10 pl-3 pr-9 text-sm text-white", glassFocus, className)}
            {...props}
          >
            {options.map((o) => (
              <option key={o.value} value={o.value} disabled={o.disabled} className="bg-black text-white">{o.label}</option>
            ))}
          </select>
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-3 -translate-y-1/2 text-white/70">
            <path d="M2.5 4.5 6 8l3.5-3.5" />
          </svg>
        </div>
        {hint && <span id={fid + "-hint"} className="mt-1.5 block text-xs text-white/60">{hint}</span>}
      </GlassSurface>
    );
  }
);
GlassSelectField.displayName = "GlassSelectField";
