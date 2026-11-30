"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { type LoaderBaseProps } from "../lib/loader-utils";

export interface ToolbarItemHx {
  key: string;
  /** Accessible name, also the tooltip. */
  label: string;
  /** Visible glyph or icon. */
  icon: React.ReactNode;
  /** Shortcut hint shown in the title, e.g. "Ctrl+B". */
  shortcut?: string;
}

export interface RichTextToolbarPropsHx extends Omit<LoaderBaseProps, "children" | "onToggle" | "onChange"> {
  /** Buttons, in order. Defaults to bold, italic, underline, strike, link, list. */
  items?: ToolbarItemHx[];
  /** Keys of the active formats. */
  active: string[];
  /** Called with the key of the pressed button. */
  onToggle?: (key: string) => void;
}

export const DEFAULT_TOOLBAR_ITEMSHx: ToolbarItemHx[] = [
  { key: "bold", label: "Bold", icon: <b>B</b>, shortcut: "Ctrl+B" },
  { key: "italic", label: "Italic", icon: <i>I</i>, shortcut: "Ctrl+I" },
  { key: "underline", label: "Underline", icon: <u>U</u>, shortcut: "Ctrl+U" },
  { key: "strike", label: "Strikethrough", icon: <s>S</s> },
  { key: "link", label: "Link", icon: <span aria-hidden="true">{"\u2197"}</span>, shortcut: "Ctrl+K" },
  { key: "list", label: "Bulleted list", icon: <span aria-hidden="true">{"\u2022\u2261"}</span> },
];

/** Formatting toolbar with toggle buttons and arrow key navigation. */
export const RichTextToolbarHx = React.forwardRef<HTMLDivElement, RichTextToolbarPropsHx>(
  ({ items = DEFAULT_TOOLBAR_ITEMSHx, active, onToggle, className, ...props }, ref) => {
    const refs = React.useRef<Array<HTMLButtonElement | null>>([]);
    const [focus, setFocus] = React.useState(0);
    const move = (to: number) => {
      const n = (to + items.length) % items.length;
      setFocus(n);
      refs.current[n]?.focus();
    };
    return (
      <div
        ref={ref}
        role="toolbar"
        aria-label="Text formatting"
        className={cn("inline-flex gap-0.5 rounded-xl border border-border bg-card p-1", className)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); move(focus + 1); }
          else if (e.key === "ArrowLeft") { e.preventDefault(); move(focus - 1); }
          else if (e.key === "Home") { e.preventDefault(); move(0); }
          else if (e.key === "End") { e.preventDefault(); move(items.length - 1); }
        }}
        {...props}
      >
        {items.map((it, i) => {
          const on = active.includes(it.key);
          return (
            <button
              key={it.key}
              ref={(el) => { refs.current[i] = el; }}
              type="button"
              aria-label={it.label}
              aria-pressed={on}
              title={it.shortcut ? `${it.label} (${it.shortcut})` : it.label}
              tabIndex={i === focus ? 0 : -1}
              onFocus={() => setFocus(i)}
              onClick={() => onToggle?.(it.key)}
              className={cn(
                "grid size-8 appearance-none place-items-center rounded-lg border-0 p-0 text-sm font-semibold outline-none transition-[background-color,color,transform] active:scale-95 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100",
                on ? "bg-primary text-primary-foreground" : "bg-transparent text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              {it.icon}
            </button>
          );
        })}
      </div>
    );
  }
);
RichTextToolbarHx.displayName = "RichTextToolbarHx";
