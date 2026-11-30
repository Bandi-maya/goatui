"use client";

import type { ReactNode } from "react";
import { LiquidGlassProvider, GlassChecklist, GlassAuthCard, GlassStatsRow, GlassPricingCard, GlassTestimonialCard } from "../../../packages/react/src";

const wrap = (node: ReactNode) => <LiquidGlassProvider><div className="mx-auto w-full max-w-md">{node}</div></LiquidGlassProvider>;

/** Live examples for the liquid glass docs pages. */
export const GLASS_DEMOS: Record<string, () => ReactNode> = {
  "glass-checklist": () => wrap(<GlassChecklist items={[{ id: "1", label: "Install the CLI", done: true }, { id: "2", label: "Pick a theme", done: true }, { id: "3", label: "Copy your first component" }, { id: "4", label: "Ship to production" }]} />),
  "glass-auth-card": () => wrap(<GlassAuthCard title="Sign in to GOAT UI" />),
  "glass-stats-row": () => wrap(<GlassStatsRow stats={[{ label: "Components", value: "622" }, { label: "Themes", value: "18" }, { label: "Stars", value: "2.1k" }]} />),
  "glass-pricing-card": () => wrap(<GlassPricingCard plan="Pro" badge="Most popular" monthly={15} yearly={12} features={["Every glass component", "Unlimited projects and themes", "Priority support"]} />),
  "glass-testimonial-card": () => wrap(<GlassTestimonialCard quote="Swapped our whole dashboard to these components in an afternoon. The theme variables just worked, dark mode included." name="Ananya Rao" role="Design lead, Northwind" rating={5} />),
};
