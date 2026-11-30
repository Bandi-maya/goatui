"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";
import { SERIES_CLASSES } from "./chart5-utils";

export interface SankeyLink {
  from: string;
  to: string;
  value: number;
}
export interface SankeyLiteProps extends Omit<LoaderBaseProps, "children"> {
  /** Two-column flow: every `from` is a source, every `to` a target. */
  links: SankeyLink[];
  height?: number;
}

/** Two-column sankey: sources on the left, targets on the right, curved ribbons between. */
export const SankeyLite = React.forwardRef<HTMLDivElement, SankeyLiteProps>(({ links, height = 180, className, label = "Flow diagram", ...props }, ref) => {
  const [hot, setHot] = React.useState<number | null>(null);
  const sources = [...new Set(links.map((l) => l.from))];
  const targets = [...new Set(links.map((l) => l.to))];
  const total = links.reduce((n, l) => n + l.value, 0) || 1;
  const W = 300; const H = height; const gap = 6; const nodeW = 8;
  const usable = (n: number) => H - gap * (n - 1);
  const layout = (names: string[], key: "from" | "to") => {
    let yy = 0; const out: Record<string, { y: number; h: number; used: number }> = {};
    names.forEach((nm) => { const v = links.filter((l) => l[key] === nm).reduce((n, l) => n + l.value, 0); const h = (v / total) * usable(names.length); out[nm] = { y: yy, h, used: 0 }; yy += h + gap; });
    return out;
  };
  const S = layout(sources, "from"); const T = layout(targets, "to");
  return (
    <div ref={ref} role="img" aria-label={label + ": " + links.map((l) => `${l.from} to ${l.to} ${l.value}`).join(", ")} className={cn("box-border w-full max-w-md", className)} {...props}>
      <svg viewBox={`-60 0 ${W + 120} ${H}`} className="block h-auto w-full" aria-hidden="true">
        {links.map((l, i) => {
          const h = (l.value / total) * usable(sources.length);
          const th = (l.value / total) * usable(targets.length);
          const a = S[l.from]; const b = T[l.to];
          const y0 = a.y + a.used + h / 2; const y1 = b.y + b.used + th / 2; a.used += h; b.used += th;
          const x0 = nodeW; const x1 = W - nodeW; const mid = (x0 + x1) / 2;
          return (
            <motion.path key={i} d={`M${x0} ${y0} C${mid} ${y0} ${mid} ${y1} ${x1} ${y1}`} fill="none" strokeWidth={Math.max(1, Math.min(h, th))} strokeLinecap="butt" className={cn(SERIES_CLASSES[sources.indexOf(l.from) % 5].replace("fill-", "stroke-"), "transition-opacity")} style={{ opacity: hot === null || hot === i ? 0.45 : 0.12 }} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ ...springSoft, delay: i * 0.04 }} onMouseEnter={() => setHot(i)} onMouseLeave={() => setHot(null)} />
          );
        })}
        {sources.map((n, i) => (<g key={n}><rect x="0" y={S[n].y} width={nodeW} height={S[n].h} rx="2" className={SERIES_CLASSES[i % 5]} /><text x="-6" y={S[n].y + S[n].h / 2} textAnchor="end" dominantBaseline="middle" className="fill-foreground text-[10px]">{n}</text></g>))}
        {targets.map((n) => (<g key={n}><rect x={W - nodeW} y={T[n].y} width={nodeW} height={T[n].h} rx="2" className="fill-foreground/70" /><text x={W + 6} y={T[n].y + T[n].h / 2} dominantBaseline="middle" className="fill-foreground text-[10px]">{n}</text></g>))}
      </svg>
    </div>
  );
});
SankeyLite.displayName = "SankeyLite";
