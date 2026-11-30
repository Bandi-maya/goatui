import * as React from "react";
import { cn } from "./utils";

/** Tone used for status chips and dots across the table family. */
export type StatusTone = "success" | "warning" | "destructive" | "muted" | "accent";

const TONE_TEXT: Record<StatusTone, string> = {
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive",
  muted: "text-muted-foreground",
  accent: "text-primary",
};
const TONE_BG: Record<StatusTone, string> = {
  success: "bg-success/10",
  warning: "bg-warning/10",
  destructive: "bg-destructive/10",
  muted: "bg-muted",
  accent: "bg-primary/10",
};
const TONE_DOT: Record<StatusTone, string> = {
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
  muted: "bg-muted-foreground/50",
  accent: "bg-primary",
};

export function toneForStatus(status: string): StatusTone {
  const s = status.toLowerCase();
  if (["active", "paid", "done", "live", "operational", "ok", "complete"].includes(s)) return "success";
  if (["away", "pending", "degraded", "warn", "in progress", "review", "draft"].includes(s)) return "warning";
  if (["overdue", "outage", "down", "error", "failed"].includes(s)) return "destructive";
  return "muted";
}

export function StatusChip({ tone, className, children }: { tone: StatusTone; className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold", TONE_BG[tone], TONE_TEXT[tone], className)}>
      {children}
    </span>
  );
}

export function StatusDot({ tone, className }: { tone: StatusTone; className?: string }) {
  return <span aria-hidden className={cn("inline-block size-2 rounded-full", TONE_DOT[tone], className)} />;
}

export const TONE_TEXT_MAP = TONE_TEXT;
export const TONE_BG_MAP = TONE_BG;
export const TONE_DOT_MAP = TONE_DOT;

type IconProps = React.SVGProps<SVGSVGElement> & { size?: number };
const base = (size: number): React.SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
});

export const TickIcon = ({ size = 14, ...p }: IconProps) => (
  <svg {...base(size)} {...p}><path d="M20 6 9 17l-5-5" /></svg>
);
export const MinusIcon = ({ size = 14, ...p }: IconProps) => (
  <svg {...base(size)} {...p}><path d="M5 12h14" /></svg>
);
export const ChevronDownIcon = ({ size = 14, ...p }: IconProps) => (
  <svg {...base(size)} {...p}><path d="m6 9 6 6 6-6" /></svg>
);
export const ChevronRightIcon = ({ size = 14, ...p }: IconProps) => (
  <svg {...base(size)} {...p}><path d="m9 18 6-6-6-6" /></svg>
);
export const ChevronLeftIcon = ({ size = 14, ...p }: IconProps) => (
  <svg {...base(size)} {...p}><path d="m15 18-6-6 6-6" /></svg>
);
export const ChevronUpIcon = ({ size = 14, ...p }: IconProps) => (
  <svg {...base(size)} {...p}><path d="m18 15-6-6-6 6" /></svg>
);
export const StarIcon = ({ size = 14, filled, ...p }: IconProps & { filled?: boolean }) => (
  <svg {...base(size)} fill={filled ? "currentColor" : "none"} {...p}><path d="M12 2.5 15 9l7 .8-5.2 4.7 1.4 6.9L12 18l-6.2 3.4 1.4-6.9L2 9.8 9 9z" /></svg>
);
export const FolderIcon = ({ size = 14, ...p }: IconProps) => (
  <svg {...base(size)} fill="currentColor" stroke="none" {...p}><path d="M2.5 6A2.5 2.5 0 0 1 5 3.5h4l2 2.5h8A2.5 2.5 0 0 1 21.5 8.5v8A2.5 2.5 0 0 1 19 19H5a2.5 2.5 0 0 1-2.5-2.5V6z" /></svg>
);
export const FileIcon = ({ size = 13, ...p }: IconProps) => (
  <svg {...base(size)} {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /></svg>
);
export const DownloadIcon = ({ size = 14, ...p }: IconProps) => (
  <svg {...base(size)} {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" /><path d="M12 15V3" /></svg>
);
export const CrownIcon = ({ size = 14, ...p }: IconProps) => (
  <svg {...base(size)} {...p}><path d="m2 7 4.5 4L12 4l5.5 7L22 7l-1.5 12h-17L2 7z" /></svg>
);
export const PinIcon = ({ size = 11, ...p }: IconProps) => (
  <svg {...base(size)} {...p}><path d="M12 17v5" /><path d="M9 10.7 6.5 14h11L15 10.7V4h1.5V2h-9v2H9v8.7z" /></svg>
);
export const PencilIcon = ({ size = 11, ...p }: IconProps) => (
  <svg {...base(size)} {...p}><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
);
export const XIcon = ({ size = 13, ...p }: IconProps) => (
  <svg {...base(size)} {...p}><path d="M18 6 6 18M6 6l12 12" /></svg>
);
export const CheckIcon = ({ size = 13, ...p }: IconProps) => (
  <svg {...base(size)} {...p}><path d="M20 6 9 17l-5-5" /></svg>
);
