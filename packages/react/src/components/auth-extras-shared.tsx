"use client";

import * as React from "react";

/* Shared inline SVG icon set for the authentication and security extras set.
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

export const AuKey = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="7.5" cy="15.5" r="4.5" /><path d="m10.9 12.1 8.6-8.6M17 5l3 3M14 8l2 2" /></svg>
);
export const AuFingerprint = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 10a2 2 0 0 0-2 2c0 2.4-.8 4.8-2 6.5M12 10a2 2 0 0 1 2 2c0 1.5-.2 3-.6 4.4M7 12a5 5 0 0 1 10 0c0 2.5-.3 4.6-1 6.5M4 8.5A8 8 0 0 1 12 5a8 8 0 0 1 8 7" /></svg>
);
export const AuShield = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /></svg>
);
export const AuMail = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
);
export const AuCopy = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><rect width="13" height="13" x="9" y="9" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
);
export const AuDownload = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
);
export const AuGlobe = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="10" /><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20ZM2 12h20" /></svg>
);
export const AuPhone = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><rect width="14" height="20" x="5" y="2" rx="2" /><path d="M12 18h.01" /></svg>
);
export const AuAlert = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3ZM12 9v4M12 17h.01" /></svg>
);
export const AuCheck = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M20 6 9 17l-5-5" /></svg>
);
export const AuX = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M18 6 6 18M6 6l12 12" /></svg>
);
export const AuRefresh = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M3 12a9 9 0 0 1 15.5-6.4L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.4L3 16M3 21v-5h5" /></svg>
);
export const AuClock = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
);
