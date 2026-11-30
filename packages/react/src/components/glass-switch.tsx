"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassSwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "role"> {
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

/** A labelled on/off switch on a glass pill. A real button with role=switch. */
export const GlassSwitch = React.forwardRef<HTMLButtonElement, GlassSwitchProps>(
  ({ label, checked, defaultChecked = false, onCheckedChange, className, disabled, ...props }, ref) => {
    const [on, setOn] = useControllable(checked, defaultChecked, onCheckedChange);
    return (
      <GlassSurface radius={999} className="inline-block">
        <button
          ref={ref}
          type="button"
          role="switch"
          aria-checked={on}
          disabled={disabled}
          onClick={() => setOn(!on)}
          className={cn("flex min-h-11 items-center gap-3 rounded-full px-4 text-sm disabled:opacity-50", glassFocus, className)}
          {...props}
        >
          <span aria-hidden="true" className={cn("relative h-6 w-10 shrink-0 rounded-full border border-white/30 transition-colors", on ? "bg-white/90" : "bg-white/15")}>
            <span className={cn("absolute top-0.5 size-4.5 rounded-full transition-all", on ? "left-[1.1rem] bg-black" : "left-0.5 bg-white")} style={{ width: 18, height: 18 }} />
          </span>
          {label}
        </button>
      </GlassSurface>
    );
  }
);
GlassSwitch.displayName = "GlassSwitch";
