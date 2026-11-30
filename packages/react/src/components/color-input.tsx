"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Input } from "./input";
import { Label } from "./label";

export interface ColorInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: string;
  defaultValue?: string;
  onChange?: (hex: string) => void;
  swatches?: string[];
  label?: string;
}

const HEX = /^#?[0-9a-fA-F]{6}$/;
const norm = (v: string) => (v.startsWith("#") ? v : `#${v}`).toLowerCase();

const DEFAULT_SWATCHES = ["#0f0f0e", "#6b4f2a", "#8a2e2e", "#2e5e3a", "#2a4a6b", "#6b2a5e", "#b0691f", "#4a4a48"];

const ColorInput = React.forwardRef<HTMLDivElement, ColorInputProps>(
  ({ className, value, defaultValue = "#6b4f2a", onChange, swatches = DEFAULT_SWATCHES, label = "Colour", ...props }, ref) => {
    const [inner, setInner] = React.useState(norm(defaultValue));
    const [text, setText] = React.useState(norm(defaultValue));
    const [invalid, setInvalid] = React.useState(false);
    const id = React.useId();
    const current = value ? norm(value) : inner;

    const commit = (hex: string) => {
      if (value === undefined) setInner(hex);
      setText(hex);
      setInvalid(false);
      onChange?.(hex);
    };
    const onText = (v: string) => {
      setText(v);
      if (HEX.test(v.trim())) commit(norm(v.trim()));
      else setInvalid(true);
    };

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-full rounded-md border border-border bg-card p-3 shadow-sm sm:p-4", className)}
        {...props}
      >
        <Label htmlFor={`${id}-hex`}>{label}</Label>
        <div className="mt-2 flex items-center gap-2">
          <label
            className="relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-border shadow-inner"
            style={{ backgroundColor: current }}
            aria-label="Open colour picker"
          >
            <input
              type="color"
              value={current}
              onChange={(e) => commit(e.target.value)}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </label>
          <Input
            id={`${id}-hex`}
            value={text}
            onChange={(e) => onText(e.target.value)}
            placeholder="#6b4f2a"
            aria-invalid={invalid}
            aria-describedby={invalid ? `${id}-err` : undefined}
            className="font-mono lowercase"
            maxLength={7}
          />
        </div>
        {invalid && (
          <p id={`${id}-err`} className="mt-1.5 text-[11px] text-destructive" role="alert">
            Use a 6-digit hex value, like #6b4f2a
          </p>
        )}
        <div className="mt-2.5 flex flex-wrap gap-1.5" role="group" aria-label="Preset colours">
          {swatches.map((hex) => (
            <button
              key={hex}
              type="button"
              onClick={() => commit(hex)}
              aria-label={`Use colour ${hex}`}
              aria-pressed={current === hex}
              className={cn(
                "h-8 w-8 rounded-md border shadow-inner transition-transform hover:scale-105",
                current === hex ? "border-primary ring-2 ring-ring" : "border-border"
              )}
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
      </div>
    );
  }
);
ColorInput.displayName = "ColorInput";

export { ColorInput };
