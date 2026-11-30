"use client";

import type { ReactNode } from "react";
import { LiquidGlassProvider, GlassCarouselWorker as GlassCarousel, GlassMeterSet, GlassContextToolbar, GlassVideoCard, GlassPricingToggle, GlassBanner, GlassFaq, GlassCommandPalette } from "../../../packages/react/src";

const wrap = (node: ReactNode) => <LiquidGlassProvider><div className="mx-auto w-full max-w-lg">{node}</div></LiquidGlassProvider>;
const btn = "min-h-11 rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Live examples for the glass show, toolbar, banner and command docs pages. */
export const GLASS_SHOWCASE_DEMOS: Record<string, () => ReactNode> = {
  "glass-carousel": () => wrap(<GlassCarousel label="Featured components" slides={[{ id: "1", title: "Navbars", description: "Glass lens that follows the active item." }, { id: "2", title: "Menus", description: "Keyboard first, themed." }, { id: "3", title: "Overlays", description: "Drawers, dialogs and palettes." }]} />),
  "glass-meter-set": () => wrap(<GlassMeterSet meters={[{ label: "Design", value: 92 }, { label: "Motion", value: 78 }, { label: "Access", value: 85 }]} />),
  "glass-context-toolbar": () => wrap(<GlassContextToolbar label="Text formatting" defaultPressed={["b"]} tools={[{ id: "b", label: "Bold", path: "M4 2.5h4a2.5 2.5 0 0 1 0 5H4zM4 7.5h4.5a2.5 2.5 0 0 1 0 5H4z" }, { id: "i", label: "Italic", path: "M10 2.5H6M10 13.5H6M9 2.5 7 13.5" }, { id: "u", label: "Underline", path: "M4 2.5v5a4 4 0 0 0 8 0v-5M3 14h10" }, { id: "l", label: "Link", path: "M7 9a3 3 0 0 0 4 0l2-2a3 3 0 0 0-4-4L8 4M9 7a3 3 0 0 0-4 0L3 9a3 3 0 0 0 4 4l1-1" }]} />),
  "glass-video-card": () => wrap(<GlassVideoCard title="Building the glass button" meta="Walkthrough, 4 days ago" duration="2:41" />),
  "glass-pricing-toggle": () => wrap(<GlassPricingToggle plan="Pro" features={["All glass components", "Every theme", "New families monthly"]} cta="Get Pro" cycles={[{ id: "m", label: "Monthly", price: "$12", note: "per month, billed monthly" }, { id: "y", label: "Yearly", price: "$96", note: "per year, two months free" }]} />),
  "glass-banner": () => wrap(<GlassBanner title="New." message="Glass components just shipped." action={{ label: "Browse", href: "#components" }} />),
  "glass-faq": () => wrap(<GlassFaq items={[{ id: "a", question: "Does it follow my theme?", answer: "Yes. Colors come from theme tokens, in light and dark." }, { id: "b", question: "Is motion reduced?", answer: "Animations stop when the system asks for reduced motion." }, { id: "c", question: "Can I use the keyboard?", answer: "Every control is reachable and shows a focus ring." }]} />),
  "glass-command-palette": () => wrap(<GlassCommandPalette commands={[{ id: "o", label: "Open components", hint: "G C" }, { id: "t", label: "Toggle theme", hint: "T" }, { id: "d", label: "Read the docs", hint: "D" }]}><button type="button" className={btn}>Open palette (Ctrl K)</button></GlassCommandPalette>),
};
