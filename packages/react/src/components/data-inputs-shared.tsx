"use client";

/* Internal shared icons for the data input extras set. */

type IconProps = { size?: number; strokeWidth?: number; className?: string };

const base = (strokeWidth = 2) => ({
  fill: "none",
  stroke: "currentColor",
  strokeWidth,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
});

export function DiCheck({ size = 12, strokeWidth = 2.5, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="M20 6 9 17l-5-5" /></svg>);
}
export function DiX({ size = 12, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="M18 6 6 18M6 6l12 12" /></svg>);
}
export function DiChevronDown({ size = 13, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="m6 9 6 6 6-6" /></svg>);
}
export function DiStar({ size = 22, filled = false, className }: IconProps & { filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3.5 14.7 9l6 .5-4.5 4 1.3 5.9L12 16.4l-5.5 3 1.3-5.9-4.5-4 6-.5Z" />
    </svg>
  );
}
export function DiPencil({ size = 12, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="M17 3a2.8 2.8 0 1 1 4 4L8 20l-5 1 1-5Z" /></svg>);
}
const tb = (props: IconProps, children: React.ReactNode) => {
  const { size = 14, strokeWidth = 2, className } = props;
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}>{children}</svg>);
};
import * as React from "react";
export function DiBold(p: IconProps) { return tb(p, <><path d="M7 4h6a3.5 3.5 0 0 1 0 7H7Z" /><path d="M7 11h7a3.5 3.5 0 0 1 0 7H7Z" /><path d="M7 4v14" /></>); }
export function DiItalic(p: IconProps) { return tb(p, <><path d="M19 4h-9M14 20H5M15 4 9 20" /></>); }
export function DiUnderline(p: IconProps) { return tb(p, <><path d="M6 4v6a6 6 0 0 0 12 0V4" /><path d="M4 20h16" /></>); }
export function DiStrike(p: IconProps) { return tb(p, <><path d="M4 12h16" /><path d="M17.3 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6.7" /></>); }
export function DiList(p: IconProps) { return tb(p, <><path d="M8 6h13M8 12h13M8 18h13" /><circle cx="4" cy="6" r="0.8" fill="currentColor" /><circle cx="4" cy="12" r="0.8" fill="currentColor" /><circle cx="4" cy="18" r="0.8" fill="currentColor" /></>); }
export function DiListOrdered(p: IconProps) { return tb(p, <><path d="M10 6h11M10 12h11M10 18h11" /><path d="M4 6h1v4M4 10h2M6 16H4c0-1 .5-1.5 1.5-1.5S7 15 7 16c0 1.5-3 1.5-3 3.5h3" /></>); }
export function DiLink(p: IconProps) { return tb(p, <><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" /><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" /></>); }
export function DiUndo(p: IconProps) { return tb(p, <><path d="M3 7v6h6" /><path d="M21 17a9 9 0 0 0-15-6.7L3 13" /></>); }
export function DiRedo(p: IconProps) { return tb(p, <><path d="M21 7v6h-6" /><path d="M3 17a9 9 0 0 1 15-6.7L21 13" /></>); }
