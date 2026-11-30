import * as React from "react";

export type DistanceUnits = "metric" | "imperial";
export type TravelMode = "walk" | "drive" | "bike" | "transit";

/** 850 m, 1.2 km, 0.3 mi, 2.4 mi. */
export function formatDistance(meters: number, units: DistanceUnits = "metric"): string {
  const m = Math.max(0, meters);
  if (units === "imperial") {
    const mi = m / 1609.344;
    if (mi < 0.1) return `${Math.round(m * 3.28084 / 10) * 10} ft`;
    return `${mi < 10 ? mi.toFixed(1) : Math.round(mi)} mi`;
  }
  if (m < 1000) return `${Math.round(m / 10) * 10 || (m > 0 ? 10 : 0)} m`;
  const km = m / 1000;
  return `${km < 10 ? km.toFixed(1) : Math.round(km)} km`;
}

/** 45 sec, 7 min, 1 hr 5 min. */
export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  if (s < 60) return `${s} sec`;
  const min = Math.round(s / 60);
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60), r = min % 60;
  return r ? `${h} hr ${r} min` : `${h} hr`;
}

/** Great-circle distance in meters. */
export function haversine(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371008.8 * Math.asin(Math.min(1, Math.sqrt(h)));
}

type P = React.SVGAttributes<SVGSVGElement>;
const svg = (p: P, children: React.ReactNode) => (
  <svg viewBox="0 0 20 20" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>{children}</svg>
);
export const PinIcon = (p: P) => svg(p, <><path d="M10 18s6-5.2 6-10a6 6 0 10-12 0c0 4.8 6 10 6 10z" /><circle cx="10" cy="8" r="2.2" /></>);
export const CrosshairIcon = (p: P) => svg(p, <><circle cx="10" cy="10" r="5" /><path d="M10 1.5v4M10 14.5v4M1.5 10h4M14.5 10h4" /></>);
export const HomeIcon = (p: P) => svg(p, <path d="M3 9.5L10 3l7 6.5V17h-4.5v-4.5h-5V17H3z" />);
export const BriefcaseIcon = (p: P) => svg(p, <><rect x="2.5" y="6" width="15" height="10.5" rx="1.5" /><path d="M7.5 6V4.2h5V6M2.5 11h15" /></>);
export const StarIcon = (p: P) => svg(p, <path d="M10 2.8l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 8.1l5-.7z" />);
export const PhoneIcon = (p: P) => svg(p, <path d="M5 3h3l1.5 3.5-2 1.3a9 9 0 004.7 4.7l1.3-2L17 11.5v3a1.5 1.5 0 01-1.6 1.5C8.6 15.6 4.4 11.4 3.5 4.600A1.5 1.5 0 015 3z" />);
export const NavIcon = (p: P) => svg(p, <path d="M17 3L3 9l6 2 2 6z" />);
export const XSmallIcon = (p: P) => svg(p, <path d="M5 5l10 10M15 5L5 15" />);
export const ModeIcon = ({ mode, ...p }: P & { mode: TravelMode }) => {
  switch (mode) {
    case "walk": return svg(p, <><circle cx="11" cy="3.8" r="1.5" /><path d="M11 6.5l-2 4 2.5 2.5V17M9 10.500L6.5 11.500M11 8l3 2" /></>);
    case "bike": return svg(p, <><circle cx="4.5" cy="13.5" r="3" /><circle cx="15.5" cy="13.5" r="3" /><path d="M4.5 13.500L8 7h4l3.5 6.500M8 7L10 13.500h5.5" /></>);
    case "transit": return svg(p, <><rect x="4" y="3" width="12" height="11" rx="2" /><path d="M4 9h12M7 17l1.5-3M13 17l-1.5-3" /><circle cx="7.5" cy="11.5" r=".5" /><circle cx="12.5" cy="11.5" r=".5" /></>);
    default: return svg(p, <><path d="M3 12l1.5-4.500A2 2 0 016.4 6h7.200a2 2 0 011.9 1.500L17 12v3h-2.500v-1.500h-9V15H3z" /><circle cx="6" cy="11" r=".6" /><circle cx="14" cy="11" r=".6" /></>);
  }
};
export type Maneuver = "depart" | "straight" | "left" | "right" | "slight-left" | "slight-right" | "uturn" | "roundabout" | "arrive";
export const ManeuverIcon = ({ maneuver, ...p }: P & { maneuver: Maneuver }) => {
  switch (maneuver) {
    case "left": return svg(p, <path d="M15 17V9a3 3 0 00-3-3H5M8.5 2.500L5 6l3.5 3.5" />);
    case "right": return svg(p, <path d="M5 17V9a3 3 0 013-3h7M11.5 2.500L15 6l-3.5 3.5" />);
    case "slight-left": return svg(p, <path d="M13 17v-5L7 6M7 11V6h5" />);
    case "slight-right": return svg(p, <path d="M7 17v-5l6-6M13 11V6H8" />);
    case "uturn": return svg(p, <path d="M6 17V8a4 4 0 118 0v3M11 8.500l3 3 3-3" />);
    case "roundabout": return svg(p, <><circle cx="10" cy="11" r="3.5" /><path d="M10 17.500v-3M10 7.500V2.500M8 4.500l2-2 2 2" /></>);
    case "arrive": return <PinIcon {...p} />;
    case "depart": return svg(p, <circle cx="10" cy="10" r="3.5" />);
    default: return svg(p, <path d="M10 17V3M6 7l4-4 4 4" />);
  }
};
