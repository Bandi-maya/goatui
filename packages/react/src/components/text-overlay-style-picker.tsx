"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface TextOverlayStyle {
  id: string;
  name: string;
}

export interface TextOverlayStylePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  styles?: TextOverlayStyle[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

const STYLE_CLASSES: Record<string, string> = {
  bold: "font-bold text-foreground",
  outline: "font-bold text-card [-webkit-text-stroke:1px_currentColor] text-foreground/0",
  shadow: "font-bold text-foreground drop-shadow-md",
  caption: "rounded bg-muted px-1.5 font-medium text-foreground",
};

/** Text overlay style picker: visual style options for text placed on a photo. */
export const TextOverlayStylePicker = React.forwardRef<HTMLDivElement, TextOverlayStylePickerProps>(function TextOverlayStylePicker(
  { className, styles = [{ id: "bold", name: "Bold" }, { id: "outline", name: "Outline" }, { id: "shadow", name: "Shadow" }, { id: "caption", name: "Caption" }], value, defaultValue = "bold", onValueChange, ...props }, ref
) {
  const [active, setActive] = useControllable<string>(value, defaultValue, onValueChange);
  return (
    <div ref={ref} role="radiogroup" aria-label="Text style" className={cn("flex w-full flex-wrap gap-2", className)} {...props}>
      {styles.map((s) => (
        <button
          key={s.id}
          type="button"
          role="radio"
          aria-checked={active === s.id}
          onClick={() => setActive(s.id)}
          className={cn(
            "flex h-12 min-w-16 items-center justify-center rounded-lg border px-3 transition-colors duration-150 ease-out motion-reduce:transition-none",
            active === s.id ? "border-primary ring-1 ring-primary" : "border-border",
            FOCUS_RING
          )}
        >
          <span className={cn("text-sm", STYLE_CLASSES[s.id] ?? "font-medium text-foreground")}>Ag</span>
          <span className="sr-only">{s.name}</span>
        </button>
      ))}
    </div>
  );
});
