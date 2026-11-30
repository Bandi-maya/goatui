"use client";

/* Internal shared icons for the timeline and process set. */

import * as React from "react";

type IconProps = { size?: number; strokeWidth?: number; className?: string };
export type TpIcon = React.ComponentType<IconProps>;

const base = (strokeWidth = 2) => ({
  fill: "none",
  stroke: "currentColor",
  strokeWidth,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
});

export function TpChevronLeft({ size = 13, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="m15 18-6-6 6-6" /></svg>);
}
export function TpChevronRight({ size = 13, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="m9 18 6-6-6-6" /></svg>);
}
export function TpTick({ size = 11, strokeWidth = 2.5, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="M20 6 9 17l-5-5" /></svg>);
}
export function TpClock({ size = 9, strokeWidth = 3, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
}
export function TpCalendar({ size = 13, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18" /></svg>);
}
export function TpBell({ size = 14, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6" /><path d="M10 20a2 2 0 0 0 4 0" /></svg>);
}
export function TpArrowDown({ size = 14, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="M12 5v14m0 0 6-6m-6 6-6-6" /></svg>);
}
export function TpX({ size = 11, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="M18 6 6 18M6 6l12 12" /></svg>);
}
export function TpDownload({ size = 11, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="M12 4v11m0 0 4-4m-4 4-4-4" /><path d="M4 19h16" /></svg>);
}
export function TpMinus({ size = 14, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="M5 12h14" /></svg>);
}
export function TpPlus({ size = 14, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="M12 5v14M5 12h14" /></svg>);
}
