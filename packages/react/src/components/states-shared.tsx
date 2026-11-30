"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/* Shared pieces for the loading, empty and error states set.
   Internal only - not re-exported from the package index. */

const base: React.SVGProps<SVGSVGElement> = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const StRefresh = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M3 12a9 9 0 0 1 15.5-6.4L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.4L3 16M3 21v-5h5" /></svg>
);
export const StLock = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><rect width="18" height="11" x="3" y="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
);
export const StWifiOff = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="m2 2 20 20M8.5 16.5a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 3.2-2.2M10.7 8.5A14 14 0 0 1 19 12.9M12 20h.01" /></svg>
);
export const StWrench = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>
);
export const StClock = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
);
export const StCloudOff = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="m2 2 20 20M5.8 5.8A5 5 0 0 0 4 14h1M17.5 17H19a4 4 0 0 0 .8-7.9A6 6 0 0 0 9.3 5.3" /></svg>
);
export const StSearchX = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="m13.5 8.5-5 5m0-5 5 5" /><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
);
export const StAlert = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" /></svg>
);
export const StSparkle = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 3v3m0 12v3M5.6 5.6l2.2 2.2m8.4 8.4 2.2 2.2M3 12h3m12 0h3M5.6 18.4l2.2-2.2m8.4-8.4 2.2-2.2" /></svg>
);

/** Pulsing placeholder block shared by the skeleton components. */
export function StBone({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return <div aria-hidden className={cn("animate-pulse rounded-md bg-muted", className)} style={style} />;
}
