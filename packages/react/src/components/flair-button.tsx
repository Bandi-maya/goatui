"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type FlairButtonStyle = "arcade" | "brutalist" | "soft" | "glass" | "keycap" | "outline-ripple";

export interface FlairButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** The look. Each has its own press behavior. */
  flair?: FlairButtonStyle;
  /** Keyboard hint shown on the keycap style. */
  shortcut?: string;
}

const base = "relative inline-flex min-h-11 cursor-pointer select-none items-center justify-center gap-2 px-5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50";

const looks: Record<FlairButtonStyle, string> = {
  arcade: "rounded-xl bg-primary text-primary-foreground shadow-[0_5px_0_0_color-mix(in_oklab,var(--goat-primary)_55%,black)] active:translate-y-[5px] active:shadow-none",
  brutalist: "rounded-none border-2 border-foreground bg-card text-foreground shadow-[4px_4px_0_0_var(--goat-foreground)] hover:-translate-x-px hover:-translate-y-px active:translate-x-1 active:translate-y-1 active:shadow-none",
  soft: "rounded-2xl bg-muted text-foreground shadow-[6px_6px_12px_rgba(0,0,0,0.12),-6px_-6px_12px_rgba(255,255,255,0.5)] active:shadow-inner aria-pressed:shadow-inner dark:shadow-[6px_6px_12px_rgba(0,0,0,0.5),-4px_-4px_10px_rgba(255,255,255,0.04)]",
  glass: "rounded-full border border-white/30 bg-white/20 text-foreground backdrop-blur-md hover:bg-white/30 active:scale-95",
  keycap: "rounded-lg border border-border bg-card text-foreground shadow-[0_2px_0_0_var(--goat-border)] active:translate-y-0.5 active:shadow-none",
  "outline-ripple": "overflow-hidden rounded-xl border border-primary text-primary hover:bg-primary/10",
};

/** A set of expressive button styles with press feedback. Use `flair` to pick one. */
const FlairButton = React.forwardRef<HTMLButtonElement, FlairButtonProps>(({ flair = "arcade", shortcut, className, children, onPointerDown, ...props }, ref) => {
  const local = React.useRef<HTMLButtonElement>(null);
  React.useImperativeHandle(ref, () => local.current as HTMLButtonElement);
  const ripple = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerDown?.(e);
    if (flair !== "outline-ripple" || !local.current) return;
    const el = local.current;
    const r = el.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 2.2;
    const s = document.createElement("span");
    s.setAttribute("data-ripple", "");
    s.setAttribute("aria-hidden", "true");
    s.className = "pointer-events-none absolute rounded-full bg-primary/25 animate-ping";
    s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px;animation-iteration-count:1`;
    el.appendChild(s);
    setTimeout(() => s.remove(), 700);
  };
  return (
    <button ref={local} type="button" onPointerDown={ripple} className={cn(base, looks[flair], className)} {...props}>
      {children}
      {flair === "keycap" && shortcut ? (
        <kbd aria-hidden className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
          {shortcut}
        </kbd>
      ) : null}
    </button>
  );
});
FlairButton.displayName = "FlairButton";

export { FlairButton };
