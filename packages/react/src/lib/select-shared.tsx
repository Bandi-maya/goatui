"use client";

import * as React from "react";
import { useOutsidePress } from "./use-dismiss";

export interface SelectOption {
  value: string;
  label: string;
  hint?: string;
  group?: string;
}

/** Controlled-or-uncontrolled string value. */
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

/** Shared listbox behaviour: open state, search, keyboard nav, outside press, Escape. */
export function useSelectListbox(options: SelectOption[], value: string | null, pick: (v: string) => void) {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const [q, setQ] = React.useState("");
  const root = React.useRef<HTMLDivElement>(null);
  const list = React.useMemo(() => {
    const n = q.trim().toLowerCase();
    return n ? options.filter((o) => o.label.toLowerCase().includes(n)) : options;
  }, [options, q]);
  React.useEffect(() => setActive(0), [q]);
  useOutsidePress(root, open, () => setOpen(false));
  const choose = (v: string) => {
    pick(v);
    setOpen(false);
    setQ("");
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setOpen(false);
      setQ("");
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setActive(Math.max(0, options.findIndex((o) => o.value === value)));
        return;
      }
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : list.length - 1)) % Math.max(list.length, 1));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open) {
        if (list[active]) choose(list[active].value);
      } else {
        setOpen(true);
        setActive(Math.max(0, options.findIndex((o) => o.value === value)));
      }
    }
  };
  return { open, setOpen, active, setActive, root, onKey, q, setQ, list, choose };
}

type IconProps = { size?: number; className?: string; strokeWidth?: number };
const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const SearchIcon = ({ size = 15, ...p }: IconProps) => (
  <svg {...base(size)} strokeWidth={2} {...p}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);
export const ChevronDownIcon = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size)} strokeWidth={2} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);
export const TickIcon = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size)} strokeWidth={2.4} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
export const PlusIcon = ({ size = 16, ...p }: IconProps) => (
  <svg {...base(size)} strokeWidth={2.2} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const XSmallIcon = ({ size = 12, ...p }: IconProps) => (
  <svg {...base(size)} strokeWidth={2.6} {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
export const GlobeIcon = ({ size = 15, ...p }: IconProps) => (
  <svg {...base(size)} strokeWidth={1.9} {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10" />
  </svg>
);
export const LockIcon = ({ size = 15, ...p }: IconProps) => (
  <svg {...base(size)} strokeWidth={1.9} {...p}>
    <rect width="18" height="11" x="3" y="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);
export const UsersIcon = ({ size = 15, ...p }: IconProps) => (
  <svg {...base(size)} strokeWidth={1.9} {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
export const SunIcon = ({ size = 15, ...p }: IconProps) => (
  <svg {...base(size)} strokeWidth={1.9} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);
export const MoonIcon = ({ size = 15, ...p }: IconProps) => (
  <svg {...base(size)} strokeWidth={1.9} {...p}>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);
export const MonitorIcon = ({ size = 15, ...p }: IconProps) => (
  <svg {...base(size)} strokeWidth={1.9} {...p}>
    <rect width="20" height="14" x="2" y="3" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </svg>
);

/** Initials avatar with a deterministic token-tone background. */
export function InitialsAvatar({ name, size = 26, className }: { name: string; size?: number; className?: string }) {
  const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <span
      aria-hidden
      className={className ?? "grid place-items-center rounded-full bg-muted font-semibold text-foreground"}
      style={{ width: size, height: size, fontSize: Math.max(9, size * 0.38) }}
    >
      {initials}
    </span>
  );
}
