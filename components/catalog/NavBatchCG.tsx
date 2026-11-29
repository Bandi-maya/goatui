"use client";

import React, { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  DropletIcon,
  FireIcon,
  FlameIcon,
  LayoutGridIcon,
  MirrorIcon,
  SnowflakeIcon,
  SodaCanIcon,
  Tap01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 84 - Navigation. Kowalski: ease-out, selection indicators,       */
/* press scale, transform-only. Every nav item really navigates or acts.  */

function Stage({ children, hint }: { children: React.ReactNode; hint: string }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-3 sm:p-4">
      <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30">
        {children}
      </div>
      <p className="pt-2 text-center text-[11px] text-muted-foreground sm:text-xs">{hint}</p>
    </div>
  );
}

const card = "w-full max-w-[260px] rounded-xl border border-border bg-card p-3";
const smallBtn = "flex items-center gap-1 rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium transition-all hover:bg-muted active:scale-95";
const navRow = "flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left text-[11px] transition-all active:scale-[0.98]";

function NavRow({ icon, title, sub, active, onClick, badge }: { icon: React.ReactNode; title: string; sub: string; active: boolean; onClick: () => void; badge?: string }) {
  return (
    <button onClick={onClick} className={`${navRow} relative ${active ? "border-primary bg-primary/5" : "border-border"}`}>
      {active && <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-primary" />}
      {icon}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-foreground">{title}</span>
        <span className="block truncate text-[9px] text-muted-foreground">{sub}</span>
      </span>
      {badge && <span className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-bold tabular-nums text-muted-foreground">{badge}</span>}
    </button>
  );
}

/* 1. Soap unit: bar nav; bars cut from the slab. */
export function SoapUnitNav() {
  const bars = [
    { n: "Sandal bar", sub: "₹35, 100g", r: 35 },
    { n: "Neem bar", sub: "₹30, herbal", r: 30 },
    { n: "Multani bar", sub: "₹25, clay", r: 25 },
  ];
  const [sel, setSel] = useState(0);
  const [count, setCount] = useState(0);
  return (
    <Stage hint="Pick the bar and cut the slab.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={DropletIcon} size={13} className="text-muted-foreground" /> Soap unit
        </p>
        <div className="space-y-1">
          {bars.map((b, i) => (
            <NavRow key={b.n} icon={<HugeiconsIcon icon={DropletIcon} size={12} className="shrink-0 text-muted-foreground" />} title={b.n} sub={b.sub} active={sel === i} onClick={() => setSel(i)} />
          ))}
        </div>
        <button onClick={() => setCount((c) => c + 10)} className={`${smallBtn} mt-2 w-full justify-center`}>Cut 10 {bars[sel].n}</button>
        {count > 0 && <p className="pt-1 text-center text-[10px] font-bold text-primary">{count} {bars[sel].n} cut - ₹{(count * bars[sel].r).toLocaleString("en-IN")}</p>}
      </div>
    </Stage>
  );
}

/* 2. Candle unit: kind nav; packs dip out. */

/* 3. Ice factory: form nav; units slide out. */

/* 4. Soda works: flavour nav; crates bottle out. */

/* 5. Tiles yard: kind nav; hundreds stack up. */

/* 6. Sanitary mart: fitting nav; items add to the order. */

/* 7. Glass works: pane nav; square feet cut. */

/* 8. Match unit: box nav; bundles pack out. */
