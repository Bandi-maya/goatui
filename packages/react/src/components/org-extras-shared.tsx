"use client";

import * as React from "react";

/* Shared inline SVG icon set for the team and org extras set.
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

export const OgBuilding = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><rect width="16" height="20" x="4" y="2" rx="2" /><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01" /></svg>
);
export const OgChevronDown = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="m6 9 6 6 6-6" /></svg>
);
export const OgChevronRight = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="m9 18 6-6-6-6" /></svg>
);
export const OgCheck = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M20 6 9 17l-5-5" /></svg>
);
export const OgX = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M18 6 6 18M6 6l12 12" /></svg>
);
export const OgKey = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="7.5" cy="15.5" r="4.5" /><path d="m10.9 12.1 8.6-8.6M17 5l3 3M14 8l2 2" /></svg>
);
export const OgShieldCheck = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></svg>
);
export const OgMail = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
);
export const OgRefresh = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M3 12a9 9 0 0 1 15.5-6.4L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.4L3 16M3 21v-5h5" /></svg>
);
export const OgCopy = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><rect width="13" height="13" x="9" y="9" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
);
export const OgEye = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>
);
export const OgEyeOff = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M9.9 4.24A9 9 0 0 1 12 4c7 0 10 8 10 8a17 17 0 0 1-2 3.2M6.6 6.6A16 16 0 0 0 2 12s3 8 10 8a9 9 0 0 0 4.5-1.2M2 2l20 20" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></svg>
);
export const OgDownload = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
);
export const OgUsers = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
);
export const OgGlobe = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="10" /><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20ZM2 12h20" /></svg>
);
