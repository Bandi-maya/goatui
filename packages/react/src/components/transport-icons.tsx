import * as React from "react";

type P = React.SVGAttributes<SVGSVGElement>;
const base = { viewBox: "0 0 20 20", fill: "currentColor", "aria-hidden": true, className: "h-5 w-5" } as const;
export const PlayGlyph = (p: P) => <svg {...base} {...p}><path d="M6 4l10 6-10 6z" /></svg>;
export const PauseGlyph = (p: P) => <svg {...base} {...p}><path d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" /></svg>;
export const PrevGlyph = (p: P) => <svg {...base} {...p}><path d="M5 4h2v12H5zM16 4v12L8 10z" /></svg>;
export const NextGlyph = (p: P) => <svg {...base} {...p}><path d="M13 4h2v12h-2zM4 4l8 6-8 6z" /></svg>;
export const VolumeGlyph = ({ muted, ...p }: P & { muted?: boolean }) => <svg {...base} {...p}><path d="M3 8h3l4-3v10l-4-3H3z" />{muted ? <path d="M13 7l4 6M17 7l-4 6" stroke="currentColor" strokeWidth="1.6" fill="none" /> : <path d="M13 7.5a4 4 0 0 1 0 5" stroke="currentColor" strokeWidth="1.6" fill="none" />}</svg>;
