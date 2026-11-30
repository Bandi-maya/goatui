"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassChoiceOption { value: string; label: string; disabled?: boolean }

interface Base extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "value" | "defaultValue"> {
  legend: string;
  options: readonly GlassChoiceOption[];
}
export interface GlassChoiceGroupMultiple extends Base {
  type?: "checkbox";
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}
export interface GlassChoiceGroupSingle extends Base {
  type: "radio";
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}
export type GlassChoiceGroupProps = GlassChoiceGroupMultiple | GlassChoiceGroupSingle;

/** A group of checkboxes or radios on a glass lens. Native inputs, so keyboard and forms work. */
export function GlassChoiceGroup(props: GlassChoiceGroupProps) {
  const { legend, options, className, type: _t, value: _v, defaultValue: _d, onValueChange: _o, ...rest } = props as Base & { type?: string; value?: unknown; defaultValue?: unknown; onValueChange?: unknown };
  const name = React.useId();
  const multiple = props.type !== "radio";
  const [sel, setSel] = useControllable<string[]>(
    multiple ? (props.value as string[] | undefined) : props.value !== undefined ? [props.value as string] : undefined,
    multiple ? ((props.defaultValue as string[] | undefined) ?? []) : props.defaultValue !== undefined ? [props.defaultValue as string] : [],
    (v) => {
      if (multiple) (props.onValueChange as ((x: string[]) => void) | undefined)?.(v);
      else (props.onValueChange as ((x: string) => void) | undefined)?.(v[0] ?? "");
    }
  );
  const change = (v: string) => {
    if (!multiple) return setSel([v]);
    setSel(sel.includes(v) ? sel.filter((x) => x !== v) : [...sel, v]);
  };
  return (
    <GlassSurface radius={20} className="p-4">
      <fieldset className={cn("min-w-0 border-0 p-0", className)} {...rest}>
        <legend className="mb-2 p-0 text-xs font-semibold uppercase tracking-wide text-white/70">{legend}</legend>
        <div className="space-y-1">
          {options.map((o) => {
            const on = sel.includes(o.value);
            return (
              <label key={o.value} className={cn("relative flex min-h-11 cursor-pointer items-center gap-3 text-sm", o.disabled && "cursor-not-allowed opacity-50")}>
                <input
                  type={multiple ? "checkbox" : "radio"}
                  name={multiple ? undefined : name}
                  checked={on}
                  disabled={o.disabled}
                  onChange={() => change(o.value)}
                  className={cn("peer absolute left-0 top-1/2 size-5 -translate-y-1/2 cursor-pointer opacity-0")}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-5 shrink-0 place-items-center border border-white/40 bg-white/10 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-white/80",
                    multiple ? "rounded-md" : "rounded-full",
                    on && "border-white bg-white text-black"
                  )}
                >
                  {on && (multiple ? (
                    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-3"><path d="M2.5 6.5 5 9l4.5-5" /></svg>
                  ) : (
                    <span className="size-2 rounded-full bg-black" />
                  ))}
                </span>
                {o.label}
              </label>
            );
          })}
        </div>
      </fieldset>
    </GlassSurface>
  );
}
