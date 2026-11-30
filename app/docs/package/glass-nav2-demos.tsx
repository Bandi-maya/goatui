"use client";

import type { ReactNode } from "react";
import { LiquidGlassProvider, GlassSidebarNav, GlassStepper } from "../../../packages/react/src";

const wrap = (node: ReactNode) => <LiquidGlassProvider><div className="mx-auto w-full max-w-md">{node}</div></LiquidGlassProvider>;

/** Live examples for the glass sidebar and stepper docs pages. */
export const GLASS_NAV2_DEMOS: Record<string, () => ReactNode> = {
  "glass-sidebar-nav": () => wrap(<GlassSidebarNav title="GOAT UI" defaultValue="comp" items={[{ id: "dash", label: "Dashboard", icon: "M3 3h4v4H3zM9 3h4v4H9zM3 9h4v4H3zM9 9h4v4H9z" }, { id: "comp", label: "Components", badge: "44", icon: "M3 3h7v7H3zM10 10h4v4h-4z" }, { id: "themes", label: "Themes", icon: "M8 2a6 6 0 1 0 0 12c1.5 0 2-1 1.2-2-.8-1.1 0-2.5 1.4-2.5H12a3 3 0 0 0 3-3c0-2.5-3.1-4.5-7-4.5Z" }]} />),
  "glass-stepper": () => wrap(<GlassStepper defaultStep={1} steps={["Copy file", "Add to registry", "Verify themes", "Ship"]} />),
};
