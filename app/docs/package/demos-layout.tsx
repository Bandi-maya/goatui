"use client";

import * as React from "react";
import type { ReactElement } from "react";
import { AppShell, AspectRatioBox, BentoGrid, BentoItem, Cluster, EdgeFadeScroll, EmptyPageCanvas, MasonryColumns, PageContainer, PageHeader, ResponsiveVisibility, Stack, StickySectionHeader } from "@goatui/react";

const Frame = ({ children }: { children: React.ReactNode }) => <div className="max-w-md space-y-3 rounded-xl border border-border bg-background p-5 text-sm">{children}</div>;
const btn = "inline-flex min-h-11 items-center rounded-lg border border-border bg-card px-4 font-medium";
const tile = "rounded-lg bg-muted p-3 text-muted-foreground";

function Shell() {
  return (
    <div className="h-72 overflow-hidden rounded-xl border border-border">
      <AppShell sidebarWidth={180} collapsedWidth={56} topbar={<span className="text-sm font-medium">Dashboard</span>} sidebar={({ collapsed }) => <nav aria-label="Main" className="space-y-1 p-2 text-sm">{["Home", "Orders", "Team"].map((l) => <a key={l} href="#" className="flex min-h-11 items-center gap-2 rounded-lg px-3 hover:bg-muted"><span aria-hidden className="size-4 rounded bg-muted-foreground/40" />{collapsed ? <span className="sr-only">{l}</span> : l}</a>)}</nav>}>
        <div className="p-4 text-sm text-muted-foreground">Main content</div>
      </AppShell>
    </div>
  );
}
function Sticky() {
  return <div className="h-56 overflow-auto rounded-xl border border-border bg-background text-sm"><div className="p-4 text-muted-foreground">Scroll down.</div><StickySectionHeader className="font-medium">Section A</StickySectionHeader>{Array.from({ length: 12 }, (_, i) => <p key={i} className="px-4 py-2 text-muted-foreground">Row {i + 1}</p>)}</div>;
}
function Masonry() { return <Frame><MasonryColumns columnWidth={120} gap={2}>{[60, 100, 80, 130, 70, 90].map((h, i) => <div key={i} className={tile} style={{ height: h }}>{i + 1}</div>)}</MasonryColumns></Frame>; }
function Bento() { return <Frame><BentoGrid cols={3} rowHeight={80} gap={2}><BentoItem colSpan={2} rowSpan={2}>Revenue</BentoItem><BentoItem>Users</BentoItem><BentoItem>Churn</BentoItem><BentoItem colSpan={3}>Activity</BentoItem></BentoGrid></Frame>; }
function Container() { return <div className="space-y-2 rounded-xl border border-border bg-background py-4 text-sm"><PageContainer size="sm" className="rounded-lg bg-muted py-2 text-center">size sm</PageContainer><PageContainer size="prose" className="rounded-lg bg-muted py-2 text-center">size prose (65ch)</PageContainer></div>; }
function Aspect() { return <Frame><div className="grid grid-cols-2 gap-3"><AspectRatioBox ratio="16/9" className={tile}>16/9</AspectRatioBox><AspectRatioBox ratio="1" className={tile}>1/1</AspectRatioBox></div></Frame>; }
function StackDemo() { return <Frame><Stack gap={2}><div className={tile}>One</div><div className={tile}>Two</div></Stack><Cluster gap={2} justify="between"><button className={btn}>Save</button><button className={btn}>Cancel</button></Cluster></Frame>; }
function Fade() { return <Frame><EdgeFadeScroll label="Activity" className="h-40">{Array.from({ length: 12 }, (_, i) => <p key={i} className="py-2">Event {i + 1}</p>)}</EdgeFadeScroll></Frame>; }
function Responsive() { return <Frame><ResponsiveVisibility showFrom="md" className="rounded-lg bg-muted p-3">Visible from md up</ResponsiveVisibility><ResponsiveVisibility hideFrom="md" className="rounded-lg bg-muted p-3">Visible below md</ResponsiveVisibility></Frame>; }
function Header() { return <div className="rounded-xl border border-border bg-background p-5"><PageHeader title="Orders" description="Everything placed in the last 30 days." breadcrumbs={[{ label: "Home", href: "#" }, { label: "Shop", href: "#" }, { label: "Orders" }]} actions={<button className={btn}>New order</button>} /></div>; }
function Empty() { return <div className="rounded-xl border border-border bg-background"><EmptyPageCanvas minHeight={260} title="No projects yet" description="Create your first project to get started." actions={<button className={btn}>New project</button>} /></div>; }

export const LAYOUT_DEMOS: Record<string, () => ReactElement> = {
  "app-shell": () => <Shell />,
  "sticky-section-header": () => <Sticky />,
  "masonry-columns": () => <Masonry />,
  "bento-grid": () => <Bento />,
  "page-container": () => <Container />,
  "aspect-ratio-box": () => <Aspect />,
  "stack": () => <StackDemo />,
  "edge-fade-scroll": () => <Fade />,
  "responsive-visibility": () => <Responsive />,
  "page-header": () => <Header />,
  "empty-page-canvas": () => <Empty />,
};
