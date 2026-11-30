"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface IconToggleButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  /** Icon shown in both states. Decorative: the label names the action. */
  icon: React.ReactNode;
  /** Accessible name and tooltip text. */
  label: string;
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

/** A toolbar icon button with a pressed state and a tooltip on hover and focus. */
const IconToggleButton = React.forwardRef<HTMLButtonElement, IconToggleButtonProps>(
  ({ icon, label, pressed, defaultPressed = false, onPressedChange, className, ...props }, ref) => {
    const [on, setOn] = useControllable(pressed, defaultPressed, onPressedChange);
    return (
      <span className="group relative inline-flex">
        <button
          ref={ref}
          type="button"
          aria-pressed={on}
          aria-label={label}
          onClick={() => setOn(!on)}
          className={cn(
            "grid h-11 w-11 place-items-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
            on ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
            className
          )}
          {...props}
        >
          <span aria-hidden className="grid place-items-center">
            {icon}
          </span>
        </button>
        <span
          role="presentation"
          className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-background opacity-0 transition-opacity duration-150 group-focus-within:opacity-100 group-hover:opacity-100"
        >
          {label}
        </span>
      </span>
    );
  }
);
IconToggleButton.displayName = "IconToggleButton";
export { IconToggleButton };
