"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface } from "./glass-surface";

export interface GlassSwatch { id: string; label: string; /** Any CSS colour. Supplied by you. */ color: string }

export interface GlassSwatchPickerProps extends Omit<React.HTMLAttributes<HTMLFieldSetElement>, "defaultValue" | "onChange"> {
  swatches: readonly GlassSwatch[];
  legend?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Colour swatch picker on a glass lens. Native radios underneath, so arrow keys and forms work. Shows the chosen name. */
export function GlassSwatchPicker({ swatches, legend = "Accent", value, defaultValue, onValueChange, className, ...props }: GlassSwatchPickerProps) {
  const [cur, setCur] = useControllable<string>(value, defaultValue ?? swatches[0]?.id ?? "", onValueChange);
  const name = React.useId();
  const chosen = swatches.find((s) => s.id === cur);
  return (
    <GlassSurface radius={16} className={cn("inline-block", className)}>
      <fieldset className="m-0 min-w-0 border-0 p-3" {...props}>
        <legend className="mb-1 p-0 text-xs text-white/70">{legend}</legend>
        <div className="flex gap-1">
          {swatches.map((s) => (
            <label key={s.id} className="relative grid size-11 cursor-pointer place-items-center">
              <input type="radio" name={name} checked={s.id === cur} onChange={() => setCur(s.id)} aria-label={s.label} className="peer absolute inset-0 size-full cursor-pointer opacity-0" />
              <span aria-hidden="true" className={cn("grid size-8 place-items-center rounded-full border-2 border-white/30 transition-transform peer-focus-visible:ring-2 peer-focus-visible:ring-white/80 motion-reduce:transition-none", s.id === cur && "scale-110 border-white")} style={{ background: s.color }}>
                {s.id === cur && <svg viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-3 drop-shadow"><path d="m2.5 6.2 2.4 2.4 4.6-5" /></svg>}
              </span>
            </label>
          ))}
        </div>
        <span aria-live="polite" className="mt-1 block text-xs text-white/70">{chosen?.label}</span>
      </fieldset>
    </GlassSurface>
  );
}
