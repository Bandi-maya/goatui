"use client";

import * as React from "react";
import { cn } from "./utils";

/* Internal helpers shared by the overlay components. Not exported from index.ts. */

/** Controlled or uncontrolled boolean/value state. */
export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void): [T, (v: T) => void] {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value !== undefined ? value : inner;
  const set = React.useCallback(
    (v: T) => {
      if (value === undefined) setInner(v);
      onChange?.(v);
    },
    [value, onChange]
  );
  return [current, set];
}

export function useEscape(active: boolean, onEscape: () => void) {
  const ref = React.useRef(onEscape);
  ref.current = onEscape;
  React.useEffect(() => {
    if (!active) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") ref.current();
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [active]);
}

export function useClickOutside(active: boolean, ref: React.RefObject<HTMLElement | null>, onOutside: () => void) {
  const cb = React.useRef(onOutside);
  cb.current = onOutside;
  React.useEffect(() => {
    if (!active) return;
    const h = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) cb.current();
    };
    document.addEventListener("pointerdown", h);
    return () => document.removeEventListener("pointerdown", h);
  }, [active, ref]);
}

/** Modal behaviour: Escape closes, focus moves in on open and returns on close. */
export function useDialogBehavior(open: boolean, onClose: () => void) {
  const ref = React.useRef<HTMLDivElement>(null);
  useEscape(open, onClose);
  React.useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const el = ref.current;
    const target = el?.querySelector<HTMLElement>("[data-autofocus], input, button, [href], [tabindex]:not([tabindex='-1'])");
    (target ?? el)?.focus();
    return () => prev?.focus?.();
  }, [open]);
  return ref;
}

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function Backdrop({ onClick, className }: { onClick?: () => void; className?: string }) {
  return <div aria-hidden="true" onClick={onClick} className={cn("absolute inset-0 z-20 bg-background/70 backdrop-blur-sm animate-in fade-in duration-150 motion-reduce:animate-none", className)} />;
}

/** Hover or focus panel with a 250ms intent delay. The panel is a role="tooltip" or a description card. */
export interface HoverPanelProps {
  trigger: React.ReactElement;
  panel: React.ReactNode;
  side?: "top" | "bottom";
  delay?: number;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  panelClassName?: string;
  className?: string;
  role?: "tooltip" | "group";
  label?: string;
}

export function HoverPanel({ trigger, panel, side = "top", delay = 250, open, onOpenChange, panelClassName, className, role = "tooltip", label }: HoverPanelProps) {
  const [show, setShow] = useControllable(open, false, onOpenChange);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const id = React.useId();
  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  const enter = () => {
    clear();
    timer.current = setTimeout(() => setShow(true), delay);
  };
  const leave = () => {
    clear();
    setShow(false);
  };
  React.useEffect(() => clear, []);
  useEscape(show, () => setShow(false));
  const child = React.cloneElement(trigger as React.ReactElement<Record<string, unknown>>, { "aria-describedby": show ? id : undefined });
  return (
    <span className={cn("relative inline-flex", className)} onMouseEnter={enter} onMouseLeave={leave} onFocus={enter} onBlur={leave}>
      {child}
      {show ? (
        <span
          id={id}
          role={role}
          aria-label={role === "group" ? label : undefined}
          className={cn(
            "absolute left-1/2 z-30 -translate-x-1/2 animate-in fade-in zoom-in-95 duration-150 motion-reduce:animate-none",
            side === "top" ? "bottom-full mb-2 origin-bottom" : "top-full mt-2 origin-top",
            panelClassName
          )}
        >
          {panel}
        </span>
      ) : null}
    </span>
  );
}
