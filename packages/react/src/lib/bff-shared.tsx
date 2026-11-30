import * as React from "react";

/** Controlled or uncontrolled value, in one hook. */
export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void) {
  const [inner, setInner] = React.useState<T>(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? (value as T) : inner;
  const set = React.useCallback(
    (next: T) => {
      if (!controlled) setInner(next);
      onChange?.(next);
    },
    [controlled, onChange]
  );
  return [current, set] as const;
}

type P = React.SVGAttributes<SVGSVGElement>;
const base = (p: P): P => ({ viewBox: "0 0 20 20", width: 16, height: 16, fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, ...p });

export const HeartIcon = ({ filled, ...p }: P & { filled?: boolean }) => (
  <svg {...base(p)} fill={filled ? "currentColor" : "none"}>
    <path d="M10 16.6C5.9 13.6 3 11 3 7.9 3 5.9 4.6 4.4 6.5 4.4c1.3 0 2.5.7 3.5 2 1-1.3 2.2-2 3.5-2 1.9 0 3.5 1.5 3.5 3.5 0 3.1-2.9 5.7-7 8.7Z" />
  </svg>
);
export const PlayIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor" stroke="none">
    <path d="M6 3.8v12.4c0 .8.9 1.3 1.6.9l9-6.2c.6-.4.6-1.4 0-1.8l-9-6.2c-.7-.4-1.6.1-1.6.9Z" />
  </svg>
);
export const PauseIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor" stroke="none">
    <rect x="4.5" y="3.5" width="4" height="13" rx="1.2" />
    <rect x="11.5" y="3.5" width="4" height="13" rx="1.2" />
  </svg>
);
export const SkipIcon = ({ dir = "next", ...p }: P & { dir?: "prev" | "next" }) => (
  <svg {...base(p)} fill="currentColor" stroke="none" style={dir === "prev" ? { transform: "scaleX(-1)" } : undefined}>
    <path d="M3.5 4.4v11.2c0 .8.9 1.3 1.6.9l8-5.6a1.1 1.1 0 0 0 0-1.8l-8-5.6c-.7-.4-1.6.1-1.6.9Z" />
    <rect x="15" y="3.5" width="1.8" height="13" rx=".9" />
  </svg>
);
export const BellIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 8a5 5 0 0 1 10 0c0 4 1.5 5 1.5 5h-13S5 12 5 8Z" />
    <path d="M8.3 16.2a1.9 1.9 0 0 0 3.4 0" />
  </svg>
);
export const CopyIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="7" y="7" width="9" height="9" rx="2" />
    <path d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
  </svg>
);
export const DownloadIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M10 3v9m0 0-3.5-3.5M10 12l3.5-3.5M4 16h12" />
  </svg>
);
export const PlusIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M10 4v12M4 10h12" />
  </svg>
);
export const MinusIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 10h12" />
  </svg>
);
export const GridIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3.5" y="3.5" width="5.5" height="5.5" rx="1.2" />
    <rect x="11" y="3.5" width="5.5" height="5.5" rx="1.2" />
    <rect x="3.5" y="11" width="5.5" height="5.5" rx="1.2" />
    <rect x="11" y="11" width="5.5" height="5.5" rx="1.2" />
  </svg>
);
export const ListIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M7 5.5h9M7 10h9M7 14.5h9M3.5 5.5h.01M3.5 10h.01M3.5 14.5h.01" />
  </svg>
);
export const ArrowIcon = ({ dir = "right", ...p }: P & { dir?: "left" | "right" }) => (
  <svg {...base(p)} style={dir === "left" ? { transform: "scaleX(-1)" } : undefined}>
    <path d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5" />
  </svg>
);
export const Spinner = (p: P) => (
  <svg {...base(p)} className={["animate-spin", p.className].filter(Boolean).join(" ")}>
    <circle cx="10" cy="10" r="7" strokeOpacity=".25" />
    <path d="M10 3a7 7 0 0 1 7 7" />
  </svg>
);
export const StarIcon = ({ filled, ...p }: P & { filled?: boolean }) => (
  <svg {...base(p)} fill={filled ? "currentColor" : "none"}>
    <path d="m10 2.8 2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 8.1l5-.7L10 2.8Z" />
  </svg>
);
