import * as React from "react";

type P = React.SVGProps<SVGSVGElement>;
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const ShieldCheckIcon = (p: P) => <svg {...base} {...p}><path d="M12 3 4.500 6v5.500c0 4.600 3.100 8 7.500 9.500 4.400-1.500 7.500-4.900 7.500-9.500V6z" /><path d="m9 12 2.200 2.200L15.500 10" /></svg>;
export const LockIcon = (p: P) => <svg {...base} {...p}><rect x="5" y="11" width="14" height="9" rx="3" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>;
export const TruckIcon = (p: P) => <svg {...base} {...p}><path d="M3 7h10v9H3zM13 10h4l3 3v3h-7" /><circle cx="7" cy="17.500" r="1.500" /><circle cx="16.500" cy="17.500" r="1.500" /></svg>;
export const RefreshIcon = (p: P) => <svg {...base} {...p}><path d="M20 12a8 8 0 1 1-2.400-5.700M20 4v4h-4" /></svg>;
export const CheckIcon = (p: P) => <svg {...base} {...p}><path d="m5 12.500 4.500 4.500L19 7.500" /></svg>;
export const StarIcon = (p: P) => <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden {...p}><path d="m10 1.500 2.600 5.400 5.900.8-4.300 4.100 1 5.800L10 14.800 4.800 17.600l1-5.800L1.500 7.700l5.900-.8z" /></svg>;
