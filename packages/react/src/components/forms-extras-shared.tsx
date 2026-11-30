"use client";

/* Internal shared icons for the forms extras set. */

type IconProps = { size?: number; strokeWidth?: number; className?: string };

const base = (strokeWidth = 2) => ({
  fill: "none",
  stroke: "currentColor",
  strokeWidth,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
});

export function FxChevronLeft({ size = 14, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="m15 18-6-6 6-6" /></svg>);
}
export function FxCalendar({ size = 13, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18" /></svg>);
}
export function FxX({ size = 12, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="M18 6 6 18M6 6l12 12" /></svg>);
}
export function FxCheck({ size = 12, strokeWidth = 2.5, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="M20 6 9 17l-5-5" /></svg>);
}
export function FxClip({ size = 14, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="m21 12-8.5 8.5a5.5 5.5 0 0 1-7.8-7.8L13 4.4a3.7 3.7 0 0 1 5.2 5.2L10 17.8a1.85 1.85 0 0 1-2.6-2.6l7.8-7.8" /></svg>);
}
export function FxStar({ size = 22, filled = false, className }: IconProps & { filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3.5 14.7 9l6 .5-4.5 4 1.3 5.9L12 16.4l-5.5 3 1.3-5.9-4.5-4 6-.5Z" />
    </svg>
  );
}
export function FxAlert({ size = 14, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="M12 4 2.5 20h19L12 4Z" /><path d="M12 10v4.5" /><circle cx="12" cy="17.4" r="0.4" fill="currentColor" /></svg>);
}
export function FxChevronDown({ size = 13, strokeWidth = 2, className }: IconProps) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" className={className} {...base(strokeWidth)}><path d="m6 9 6 6 6-6" /></svg>);
}
