"use client";

import type { ReactNode } from "react";
import { LiquidGlassProvider, GlassPopoverMenu, GlassContextMenu, GlassDrawer, GlassSkeleton, GlassNotificationCenter } from "../../../packages/react/src";

const wrap = (node: ReactNode) => <LiquidGlassProvider><div className="mx-auto w-full max-w-md">{node}</div></LiquidGlassProvider>;
const menu = [{ id: "copy", label: "Copy", hint: "Ctrl C" }, { id: "paste", label: "Paste", hint: "Ctrl V" }, { id: "rename", label: "Rename" }, { id: "del", label: "Delete", danger: true }];
const btn = "min-h-11 rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Live examples for the glass overlay docs pages. */
export const GLASS_OVER_DEMOS: Record<string, () => ReactNode> = {
  "glass-popover-menu": () => wrap(<GlassPopoverMenu label="Actions" items={menu} />),
  "glass-context-menu": () => wrap(<GlassContextMenu items={menu} className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground" tabIndex={0}>Right click here, or focus and press Shift+F10</GlassContextMenu>),
  "glass-drawer": () => wrap(<GlassDrawer title="Navigate" links={[{ id: "h", label: "Home" }, { id: "c", label: "Components" }, { id: "t", label: "Themes" }]}><button type="button" className={btn}>Open drawer</button></GlassDrawer>),
  "glass-skeleton": () => wrap(<GlassSkeleton lines={3} />),
  "glass-notification-center": () => wrap(<GlassNotificationCenter items={[{ id: "1", title: "Build passed", body: "main is green", time: "2m" }, { id: "2", title: "New comment", body: "On the pricing card", time: "9m" }, { id: "3", title: "Invite accepted", time: "1h" }]} />),
};
