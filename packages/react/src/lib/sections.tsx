"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "./utils";

export interface FooterLink {
  label: string;
  href?: string;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

/** True when the user has not asked for reduced motion. */
export function useMotionOk(): boolean {
  return !useReducedMotion();
}

/** Eyebrow + title + supporting copy block shared by the section components. */
export function SectionHead({ eyebrow, title, sub, center, className }: { eyebrow?: string; title?: string; sub?: string; center?: boolean; className?: string }) {
  if (!eyebrow && !title && !sub) return null;
  return (
    <div className={cn("max-w-xl", center && "mx-auto text-center", className)}>
      {eyebrow && <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{eyebrow}</p>}
      {title && <h2 className={cn("text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl lg:text-3xl", eyebrow && "mt-2")}>{title}</h2>}
      {sub && <p className="mt-2 text-sm text-muted-foreground sm:text-base">{sub}</p>}
    </div>
  );
}

/** Standard footer link columns. */
export function FooterLinkCols({ columns, className }: { columns: FooterColumn[]; className?: string }) {
  if (columns.length === 0) return null;
  return (
    <nav aria-label="Footer" className={cn("grid grid-cols-2 gap-6 sm:grid-cols-4", className)}>
      {columns.map((c) => (
        <div key={c.heading}>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-foreground">{c.heading}</h3>
          <ul className="mt-3 space-y-2">
            {c.links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href ?? "#"}
                  className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

type IconProps = { size?: number; className?: string; style?: React.CSSProperties; "aria-label"?: string };
const svg = (size: number, className?: string, style?: React.CSSProperties, label?: string) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...(label ? { role: "img" as const, "aria-label": label } : { "aria-hidden": true as const }),
  className,
  style,
});

export const IconPlus = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><path d="M12 5v14M5 12h14" /></svg>);
export const IconCheck = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><path d="M20 6 9 17l-5-5" /></svg>);
export const IconCross = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><path d="M18 6 6 18M6 6l12 12" /></svg>);
export const IconMail = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>);
export const IconGlobe = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>);
export const IconMonitor = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><rect width="20" height="14" x="2" y="3" rx="2" /><path d="M8 21h8M12 17v4" /></svg>);
export const IconSun = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>);
export const IconMoon = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>);
export const IconClock = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>);
export const IconArrowUpRight = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><path d="M7 17 17 7M7 7h10v10" /></svg>);
export const IconRotateCcw = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>);
export const IconChevronDown = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><path d="m6 9 6 6 6-6" /></svg>);
export const IconChevronLeft = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><path d="m15 18-6-6 6-6" /></svg>);
export const IconChevronRight = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><path d="m9 18 6-6-6-6" /></svg>);
export const IconRocket = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></svg>);
export const IconRss = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" /><circle cx="5" cy="19" r="1" /></svg>);
export const IconChat = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>);
export const IconVideo = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><path d="m22 8-6 4 6 4V8Z" /><rect width="14" height="12" x="2" y="6" rx="2" /></svg>);
export const IconSpinner = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><path d="M21 12a9 9 0 1 1-6.219-8.56" /></svg>);

export interface SectionCta {
  label: string;
  href?: string;
  onClick?: () => void;
}

/** Primary (chevron) + quiet secondary call-to-action pair shared by the CTA sections. */
export function SectionCtas({ primary, secondary, center, inverse, className }: { primary?: SectionCta; secondary?: SectionCta; center?: boolean; inverse?: boolean; className?: string }) {
  if (!primary && !secondary) return null;
  return (
    <div className={cn("flex flex-wrap items-center gap-2 sm:gap-3", center && "justify-center", className)}>
      {primary && (
        <a
          href={primary.href ?? "#"}
          onClick={primary.onClick}
          className={cn(
            "group inline-flex min-h-11 max-w-full items-center gap-1 break-words rounded-xl px-5 text-sm font-medium transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            inverse ? "bg-primary-foreground text-primary" : "bg-primary text-primary-foreground"
          )}
        >
          {primary.label}
          <IconChevronRight size={16} className="shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
        </a>
      )}
      {secondary && (
        <a
          href={secondary.href ?? "#"}
          onClick={secondary.onClick}
          className={cn(
            "inline-flex min-h-11 max-w-full items-center break-words rounded-lg px-3 text-sm font-medium underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            inverse ? "text-primary-foreground/80 hover:text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          {secondary.label}
        </a>
      )}
    </div>
  );
}
export const IconCopy = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><rect width="14" height="14" x="8" y="8" rx="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>);
export const IconLink = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>);
export const IconQuote = ({ size = 16, className, style, "aria-label": label }: IconProps) => (<svg {...svg(size, className, style, label)}><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" /><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" /></svg>);
