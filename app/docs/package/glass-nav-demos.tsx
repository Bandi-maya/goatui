"use client";

import type { ReactNode } from "react";
import { LiquidGlassProvider, GlassNavBar, GlassTabs, GlassModal } from "../../../packages/react/src";

const wrap = (node: ReactNode) => <LiquidGlassProvider><div className="mx-auto w-full max-w-xl">{node}</div></LiquidGlassProvider>;

/** Live examples for the glass navigation docs pages. */
export const GLASS_NAV_DEMOS: Record<string, () => ReactNode> = {
  "glass-nav-bar": () => wrap(<GlassNavBar brand="GOAT" ctaLabel="Get started" items={[{ id: "c", label: "Components" }, { id: "t", label: "Themes" }, { id: "d", label: "Docs" }, { id: "p", label: "Pricing" }]} />),
  "glass-tabs": () => wrap(<GlassTabs tabs={[{ id: "a", label: "Preview", content: "The live render, exactly as it ships." }, { id: "b", label: "Code", content: "One self-contained TSX file that reads theme variables." }, { id: "c", label: "Usage", content: "Drop it into any page." }]} />),
  "glass-modal": () => wrap(<GlassModal title="Publish changes" description="Your edits go live on the site immediately." confirmLabel="Publish"><button type="button" className="min-h-11 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground">Open modal</button></GlassModal>),
};
