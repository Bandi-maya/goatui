"use client";

import type { ReactNode } from "react";
import { LiquidGlassProvider, GlassFooter, GlassHero, GlassNewsletterSignup } from "../../../packages/react/src";

const wrap = (node: ReactNode) => <LiquidGlassProvider><div className="mx-auto w-full max-w-2xl">{node}</div></LiquidGlassProvider>;

/** Live examples for the glass layout docs pages. */
export const GLASS_LAYOUT_DEMOS: Record<string, () => ReactNode> = {
  "glass-footer": () => wrap(<GlassFooter brand="GOAT UI" tagline="Glass components that read your theme." legal="2026 GOAT UI" columns={[{ heading: "Product", links: [{ label: "Components", href: "#components" }, { label: "Themes", href: "#themes" }] }, { heading: "Docs", links: [{ label: "Get started", href: "#start" }, { label: "Theming", href: "#theming" }] }, { heading: "Company", links: [{ label: "About", href: "#about" }, { label: "Contact", href: "#contact" }] }]} />),
  "glass-hero": () => wrap(<GlassHero eyebrow="New" headline="Liquid glass for every screen." body="Typed TSX components that follow your theme tokens." primary={{ label: "Browse components", href: "#components" }} secondary={{ label: "Read the docs", href: "#docs" }} />),
  "glass-newsletter-signup": () => wrap(<GlassNewsletterSignup />),
};
