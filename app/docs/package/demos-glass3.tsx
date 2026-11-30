"use client";

import * as React from "react";
import type { ReactElement } from "react";
import { GlassCard, GlassCarousel, GlassLiveBadge, GlassProgress, GlassSparkline, GlassThemePicker } from "@goatui/react";

const Stage = ({ children }: { children: React.ReactNode }) => <div className="max-w-md rounded-2xl bg-black p-4 text-white">{children}</div>;

function ProgressDemo() {
  const [v, setV] = React.useState(35);
  React.useEffect(() => {
    const t = setInterval(() => setV((x) => (x >= 100 ? 20 : x + 5)), 700);
    return () => clearInterval(t);
  }, []);
  return (
    <Stage>
      <div className="space-y-3">
        <GlassProgress label="Upload" value={v} showValue />
        <GlassProgress label="Working" />
      </div>
    </Stage>
  );
}

export const GLASS_KIT_DEMOS: Record<string, () => ReactElement> = {
  "glass-card": () => (
    <Stage>
      <GlassCard title="Pro" description="Everything in Free, plus unlimited projects." footer={<button type="button" className="min-h-11 rounded-full bg-white px-5 text-sm font-medium text-black">Upgrade</button>} />
    </Stage>
  ),
  "glass-live-badge": () => (
    <Stage>
      <div className="flex gap-3"><GlassLiveBadge label="Live preview" /><GlassLiveBadge label="Paused" live={false} /></div>
    </Stage>
  ),
  "glass-progress": () => <ProgressDemo />,
  "glass-theme-picker": () => (
    <Stage>
      <GlassThemePicker onModeChange={() => {}} themes={[{ id: "default", label: "Default", color: "#38bdf8" }, { id: "mono", label: "Mono", color: "#f5f5f5" }, { id: "sand", label: "Sand", color: "#d6c7a1" }, { id: "paper", label: "Paper", color: "#fafaf9" }]} />
    </Stage>
  ),
  "glass-sparkline": () => <Stage><GlassSparkline label="Catalog views" value="12,408" delta="+18%" points={[4, 6, 5, 8, 7, 10, 9, 12, 11, 14]} /></Stage>,
  "glass-carousel": () => (
    <Stage>
      <GlassCarousel
        label="Showcase"
        slides={["Aurora", "Ember", "Tide"].map((k) => ({ id: k, label: k, content: <span className="text-lg font-semibold">{k}</span> }))}
      />
    </Stage>
  ),
};
