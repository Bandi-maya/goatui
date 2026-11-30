"use client";

/* Internal helpers shared by the Bento family. Never exported from src/index.ts. */

import * as React from "react";

export const BENTO_TILE = "rounded-md border border-border bg-card shadow-sm";

export const BENTO_SPRING = { type: "spring", stiffness: 300, damping: 28, mass: 0.9 } as const;

/** Deterministic placeholder image URL (overridable via item props). */
export function bentoImg(seed: string, w: number, h: number) {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}

/** Tiny inline sparkline reading the primary token. */
export function BentoSpark({ points, className = "" }: { points: number[]; className?: string }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const norm = points.map((p) => 30 - ((p - min) / (max - min || 1)) * 26 - 2);
  const d = points.map((_, i) => `${(i / (points.length - 1)) * 100},${norm[i]}`).join(" L");
  return (
    <svg viewBox="0 0 100 32" preserveAspectRatio="none" className={className} aria-hidden>
      <path d={`M${d}`} fill="none" className="stroke-primary" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---- Internal stroke-icon set (Hugeicons-style, 24x24, currentColor) ---- */

export interface BentoIconProps extends React.SVGAttributes<SVGSVGElement> {
  size?: number;
}

function ibase({ size = 18, ...props }: BentoIconProps) {
  return {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };
}

export const BentoFlashIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" /></svg>
);
export const BentoMoonIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" /></svg>
);
export const BentoShieldIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M12 2 4 5.5v5.6c0 5 3.4 8.7 8 10.4 4.6-1.7 8-5.4 8-10.4V5.5L12 2Z" /></svg>
);
export const BentoRocketIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M12 15c-2.5-2.5-2-8 1.5-11.5C17 7 16.5 12.5 14 15l-2 0Z" /><path d="M12 15c-2.5-2.5-2-8 1.5-11.5m0 0C17 7 16.5 12.5 14 15" /><path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2" /><path d="M9 12 6 9c1-3 3-4 5-4M12 15l3 3c3-1 4-3 4-5" /></svg>
);
export const BentoArrowUpIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M12 19V5" /><path d="m5 12 7-7 7 7" /></svg>
);
export const BentoArrowDownIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg>
);
export const BentoArrowRightIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
);
export const BentoImageIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-4.5-4.5L6 21" /></svg>
);
export const BentoChartIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M3 3v18h18" /><path d="m7 14 4-4 3 3 5-6" /></svg>
);
export const BentoUsersIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
);
export const BentoTickIcon = (p: BentoIconProps) => (
  <svg {...ibase({ strokeWidth: 2.6, ...p })}><path d="M20 6 9 17l-5-5" /></svg>
);
export const BentoStarIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z" /></svg>
);
export const BentoHeartIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
);
export const BentoQuoteIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M10 8c-3 .5-5 2.5-5 6v3h5v-5H7.5c0-2 1-3 2.5-3.5V8Z" /><path d="M20 8c-3 .5-5 2.5-5 6v3h5v-5h-2.5c0-2 1-3 2.5-3.5V8Z" /></svg>
);
export const BentoClockIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const BentoCheckCircleIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><circle cx="12" cy="12" r="9" /><path d="m8.5 12.5 2.5 2.5 5-5.5" /></svg>
);
export const BentoChevronDownIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="m6 9 6 6 6-6" /></svg>
);
export const BentoPlayIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="m6 4 14 8-14 8V4Z" /></svg>
);
export const BentoPauseIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
);
export const BentoSunIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4" /></svg>
);
export const BentoCloudIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M17.5 19a4.5 4.5 0 1 0-.42-8.98 6 6 0 1 0-10.4 4.4A3.5 3.5 0 0 0 7.5 19h10Z" /></svg>
);
export const BentoRainIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M17.5 14a4.5 4.5 0 1 0-.42-8.98 6 6 0 1 0-10.4 4.4A3.5 3.5 0 0 0 7.5 14h10Z" /><path d="m8 17-1 3m5-3-1 3m5-3-1 3" /></svg>
);
export const BentoWindIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M3 8h9.5a2.5 2.5 0 1 0-2.4-3.2M3 12h13.5a2.5 2.5 0 1 1-2.4 3.2M3 16h6" /></svg>
);
export const BentoLocationIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
);
export const BentoBoxIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="m12 2 8 4.5v9L12 20l-8-4.5v-9L12 2Z" /><path d="m4 6.5 8 4.5 8-4.5M12 11v9" /></svg>
);
export const BentoDropletIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M12 2s6 6.5 6 11a6 6 0 1 1-12 0c0-4.5 6-11 6-11Z" /></svg>
);
export const BentoBookIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15Z" /><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" /></svg>
);
export const BentoWalletIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" /><path d="M16 12h.01" /><path d="M3 9h18" /></svg>
);
export const BentoFlameIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M12 22c4 0 7-2.7 7-6.5 0-4-3-6-4.5-9C13 4 13 2 13 2s-6 4.5-6 10c-1-1-1.5-2.5-1.5-2.5C4.5 11 5 12 5 15.5 5 19.3 8 22 12 22Z" /></svg>
);
export const BentoTargetIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></svg>
);
export const BentoBusIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><rect x="4" y="3" width="16" height="14" rx="2" /><path d="M4 9h16" /><circle cx="8" cy="19" r="1.6" /><circle cx="16" cy="19" r="1.6" /><path d="M8 13h.01M16 13h.01" /></svg>
);
export const BentoCardIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18" /></svg>
);
export const BentoBankIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="m3 9 9-6 9 6" /><path d="M4 9v10m16-10v10M8 12v5m4-5v5m4-5v5" /><path d="M2 19h20" /></svg>
);
export const BentoPhoneIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></svg>
);
export const BentoWifiIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M2 9a15 15 0 0 1 20 0" /><path d="M5.5 12.5a10 10 0 0 1 13 0" /><path d="M9 16a5 5 0 0 1 6 0" /><path d="M12 19.5h.01" /></svg>
);
export const BentoTvIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><rect x="3" y="5" width="18" height="12" rx="2" /><path d="m9 21 3-4 3 4" /></svg>
);
export const BentoFileIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z" /><path d="M14 2v6h6" /></svg>
);
export const BentoFingerprintIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><path d="M12 11a3 3 0 0 0-3 3c0 2.5-.5 4.5-1.5 6" /><path d="M12 11a3 3 0 0 1 3 3c0 3-.3 5-.8 6.5" /><path d="M5.5 8.5A7 7 0 0 1 19 14c0 2.5-.2 4.5-.6 6" /><path d="M4.2 13.5c.1 1.5.2 3 .5 4.5" /></svg>
);
export const BentoCertificateIcon = (p: BentoIconProps) => (
  <svg {...ibase(p)}><circle cx="12" cy="9" r="6" /><path d="m8.5 14-2 8 5.5-3 5.5 3-2-8" /><path d="m10 9 1.5 1.5L14.5 7" /></svg>
);
export const BentoZapIcon = BentoFlashIcon;

/* ---- Errand-style tiles shared by the household bentos ---- */

export interface BentoKeyValueRow {
  label: string;
  value: string;
}

/** Key-value rows tile used by several household bentos. Internal only. */
export function BentoKeyValueTile({
  title,
  titleIcon,
  rows,
  note,
  noteStrong = false,
  className = "",
}: {
  title: string;
  titleIcon?: React.ReactNode;
  rows: BentoKeyValueRow[];
  note?: string;
  noteStrong?: boolean;
  className?: string;
}) {
  return (
    <div className={`${BENTO_TILE} min-w-0 p-4 ${className}`}>
      <div className={titleIcon ? "flex items-center gap-2" : undefined}>
        {titleIcon}
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{title}</span>
      </div>
      <div className="mt-2.5 space-y-1.5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline justify-between gap-2 text-[11px]">
            <span className="truncate text-muted-foreground">{row.label}</span>
            <span className="shrink-0 font-semibold tabular-nums text-foreground">{row.value}</span>
          </div>
        ))}
      </div>
      {note && (
        <p className={`mt-2 border-t border-border pt-2 text-[10px] ${noteStrong ? "font-semibold tabular-nums text-foreground" : "text-muted-foreground"}`}>{note}</p>
      )}
    </div>
  );
}

/** Full-width errand header tile: icon, title, subtitle, badge or action. Internal only. */
export function BentoErrandHeader({
  icon,
  title,
  subtitle,
  badge,
  badgeTone = "primary",
  actionLabel,
  onAction,
}: {
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  badge?: string;
  badgeTone?: "primary" | "destructive" | "muted";
  actionLabel?: string;
  onAction?: () => void;
}) {
  const badgeClass =
    badgeTone === "destructive"
      ? "bg-destructive/10 text-destructive"
      : badgeTone === "muted"
        ? "bg-muted text-foreground"
        : "bg-primary/10 text-primary";
  return (
    <div className={`${BENTO_TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
      <div className="flex min-w-0 items-center gap-3">
        {icon && <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">{icon}</span>}
        <span className="min-w-0">
          <span className="block text-sm font-bold text-foreground">{title}</span>
          {subtitle && <span className="block truncate text-[11px] text-muted-foreground">{subtitle}</span>}
        </span>
      </div>
      {actionLabel ? (
        <button
          type="button"
          onClick={onAction}
          className="shrink-0 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold text-primary-foreground transition-transform active:scale-95"
        >
          {actionLabel}
        </button>
      ) : badge ? (
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${badgeClass}`}>{badge}</span>
      ) : null}
    </div>
  );
}
