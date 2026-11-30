"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "./utils";

/* Shared internals for the accordion family. Not exported from the package. */

export const SPRING_SOFT = { type: "spring", stiffness: 260, damping: 32 } as const;
export const SPRING_SNAP = { type: "spring", stiffness: 520, damping: 34 } as const;
export const SPRING_LOOSE = { type: "spring", stiffness: 180, damping: 22 } as const;

/** Wraps a transition so reduced-motion users get an instant state. */
export function useT() {
  const reduced = useReducedMotion();
  return React.useCallback((t: object) => (reduced ? { duration: 0 } : t), [reduced]);
}

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** Row header button: 44px tall, press feedback, full-width. */
export const headBase = cn(
  "flex min-h-11 w-full cursor-pointer items-center gap-3 text-left text-sm font-medium transition-[transform,background-color] duration-100 active:scale-[0.99]",
  focusRing
);

export interface SingleOpenProps {
  /** Controlled open item value, or null when all are closed. */
  value?: string | null;
  /** Initially open item for uncontrolled use. */
  defaultValue?: string | null;
  /** Called with the new open value, or null when the open item closes. */
  onValueChange?: (value: string | null) => void;
}

export interface MultiOpenProps {
  /** Controlled list of open item values. */
  value?: string[];
  /** Initially open items for uncontrolled use. */
  defaultValue?: string[];
  /** Called with the new list of open values. */
  onValueChange?: (value: string[]) => void;
}

export interface Disclosure {
  current: string | null;
  isOpen: (v: string) => boolean;
  toggle: (v: string) => void;
  set: (v: string | null) => void;
}

/** Single-open state that works controlled or uncontrolled. */
export function useSingleOpen({ value, defaultValue = null, onValueChange }: SingleOpenProps): Disclosure {
  const [inner, setInner] = React.useState<string | null>(defaultValue);
  const current = value !== undefined ? value : inner;
  const set = React.useCallback(
    (v: string | null) => {
      if (value === undefined) setInner(v);
      onValueChange?.(v);
    },
    [value, onValueChange]
  );
  return {
    current,
    isOpen: (v) => current === v,
    toggle: (v) => set(current === v ? null : v),
    set,
  };
}

export interface MultiDisclosure {
  current: string[];
  isOpen: (v: string) => boolean;
  toggle: (v: string) => void;
}

/** Multi-open state that works controlled or uncontrolled. */
export function useMultiOpen({ value, defaultValue = [], onValueChange }: MultiOpenProps): MultiDisclosure {
  const [inner, setInner] = React.useState<string[]>(defaultValue);
  const current = value ?? inner;
  const toggle = (v: string) => {
    const next = current.includes(v) ? current.filter((x) => x !== v) : [...current, v];
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };
  return { current, isOpen: (v) => current.includes(v), toggle };
}

/** Spring height reveal. The region is labelled by its header button. */
export function Reveal({
  open,
  id,
  labelledBy,
  children,
  className,
}: {
  open: boolean;
  id: string;
  labelledBy: string;
  children: React.ReactNode;
  className?: string;
}) {
  const t = useT();
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id={id}
          role="region"
          aria-labelledby={labelledBy}
          className={cn("overflow-hidden", className)}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={t(SPRING_SOFT)}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Stable id helper: `${base}-h-${key}` for headers and `${base}-p-${key}` for panels. */
export function useIds() {
  const base = React.useId().replace(/:/g, "");
  return { h: (k: string | number) => `${base}-h-${k}`, p: (k: string | number) => `${base}-p-${k}` };
}

export type KitIconName = "chevron" | "plus" | "folder" | "check" | "x" | "search" | "grip" | "trash" | "archive" | "star" | "image" | "play" | "pause" | "chat" | "bell" | "box" | "chart" | "file";

const PATHS: Record<KitIconName, React.ReactNode> = {
  chevron: <path d="M4 6l4 4 4-4" />,
  plus: <path d="M8 3v10M3 8h10" />,
  folder: <path d="M2 4h4l2 2h6v6H2V4z" />,
  check: <path d="M3 8.5l3.4 3.4L13 5" />,
  x: <path d="M4 4l8 8M12 4l-8 8" />,
  search: (
    <>
      <circle cx="7" cy="7" r="4" />
      <path d="M10.2 10.2L14 14" />
    </>
  ),
  grip: <path d="M5.5 4h.9M5.5 8h.9M5.5 12h.9M9.6 4h.9M9.6 8h.9M9.6 12h.9" />,
  trash: <path d="M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.7 8.5h5.6l.7-8.5M6.8 7v4M9.2 7v4" />,
  archive: (
    <>
      <rect x="2.5" y="3" width="11" height="3" rx=".6" />
      <path d="M3.5 6v7h9V6M6.5 8.5h3" />
    </>
  ),
  star: <path d="M8 2l1.8 3.8L14 6.4l-3 3 .7 4.1L8 11.6 4.3 13.5 5 9.4 2 6.4l4.2-.6L8 2z" />,
  image: (
    <>
      <rect x="2.5" y="3" width="11" height="10" rx="1" />
      <path d="M2.5 10.5l3-3 2.5 2.5 2-2 3.5 3.5" />
    </>
  ),
  play: <path d="M5 3l8 5-8 5V3z" />,
  pause: <path d="M5 3h2.4v10H5zM8.6 3H11v10H8.6z" />,
  chat: <path d="M3 4h10v6H8l-3 3v-3H3V4z" />,
  bell: <path d="M4 10V7a4 4 0 018 0v3l1 2H3l1-2zM7 13h2" />,
  box: <path d="M3 5l5-2 5 2v6l-5 2-5-2V5zM3 5l5 2 5-2M8 7v6" />,
  chart: <path d="M3 13V8M8 13V3M13 13v-4" />,
  file: <path d="M4 2h5l3 3v9H4V2zM9 2v3h3" />,
};

export function KitIcon({ name, size = 16, className }: { name: KitIconName; size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {PATHS[name]}
    </svg>
  );
}

/** Base data every accordion item shares. */
export interface AccordionEntry {
  /** Unique value used for open state. */
  value: string;
  /** Header content. */
  title: React.ReactNode;
  /** Panel content. */
  content: React.ReactNode;
}

export { motion, AnimatePresence, cn };
