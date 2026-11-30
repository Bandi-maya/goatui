"use client";

import * as React from "react";
import {
  AvatarGroup, BarChart, Button, CommandPalette, ConfirmDialog, DescriptionList, DonutChart, EmptyState, Gauge, Heatmap,
  HoverCard, LineChart, Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger, Sparkline, StatCard, Timeline,
} from "@goatui/react";

const week = [
  { label: "Mon", value: 12 }, { label: "Tue", value: 20 }, { label: "Wed", value: 15 },
  { label: "Thu", value: 26 }, { label: "Fri", value: 18 },
];

function PaletteDemo() {
  const [last, setLast] = React.useState("none");
  const [open, setOpen] = React.useState(false);
  return (
    <div className="space-y-2">
      <Button variant="outline" onClick={() => setOpen(true)}>Open palette (Ctrl+K)</Button>
      <p className="text-xs text-muted-foreground">Last command: {last}</p>
      <CommandPalette
        hotkey open={open} onOpenChange={setOpen} onSelect={(i) => setLast(i.label)}
        items={[
          { id: "new", label: "New file", group: "File", hint: "N" },
          { id: "open", label: "Open file", group: "File" },
          { id: "theme", label: "Toggle theme", group: "View", keywords: ["dark", "light"] },
        ]}
      />
    </div>
  );
}

/** Demos keyed by docs slug. Merge into DEMOS in component-demo.tsx (see notes file). */
export const GALLERY_DEMOS_A: Record<string, () => React.ReactElement> = {
  "bar-chart": () => (
    <div className="grid max-w-md gap-6">
      <BarChart aria-label="Visits by day" data={week} showValues />
      <BarChart aria-label="Visits by day, horizontal" data={week} orientation="horizontal" tone="success" showValues />
    </div>
  ),
  "line-chart": () => (
    <div className="max-w-md"><LineChart aria-label="Signups" data={[3, 5, 4, 8, 7, 11, 10]} area showPoints /></div>
  ),
  sparkline: () => (
    <div className="flex items-center gap-4">
      <Sparkline aria-label="Up" data={[2, 4, 3, 6, 5, 8]} tone="success" />
      <Sparkline aria-label="Down" data={[8, 6, 7, 3, 4, 2]} tone="destructive" />
    </div>
  ),
  "donut-chart": () => (
    <DonutChart aria-label="Traffic sources" data={[{ label: "Direct", value: 40 }, { label: "Search", value: 35 }, { label: "Social", value: 25 }]} />
  ),
  gauge: () => (
    <div className="flex gap-6"><Gauge aria-label="CPU" value={72} label="72%" tone="warning" /><Gauge aria-label="Disk" value={30} label="30%" tone="success" /></div>
  ),
  heatmap: () => (
    <Heatmap aria-label="Activity" rowLabels={["Mon", "Tue", "Wed"]} colLabels={["1", "2", "3", "4", "5", "6"]} data={[[0, 2, 4, 1, 3, 0], [1, 3, 4, 2, 0, 1], [4, 0, 2, 3, 1, 4]]} />
  ),
  "stat-card": () => (
    <div className="grid max-w-sm gap-3">
      <StatCard label="Revenue" value="$4,210" delta={12} deltaLabel="vs last week" trend={<Sparkline aria-label="trend" data={[1, 3, 2, 5, 4, 7]} tone="success" />} />
      <StatCard label="Churn" value="2.1%" delta={-0.4} invertDelta />
    </div>
  ),
  timeline: () => (
    <div className="max-w-sm">
      <Timeline items={[
        { id: "1", title: "Order placed", time: "9:00", status: "done" },
        { id: "2", title: "Shipped", description: "Left the warehouse", time: "13:20", status: "current" },
        { id: "3", title: "Delivered", status: "upcoming" },
      ]} />
    </div>
  ),
  "description-list": () => (
    <div className="max-w-sm"><DescriptionList items={[{ term: "Plan", detail: "Pro" }, { term: "Seats", detail: "5" }, { term: "Renews", detail: "1 Jan 2027" }]} /></div>
  ),
  "empty-state": () => (
    <div className="max-w-sm"><EmptyState title="No projects yet" description="Create your first one to get started." action={<Button size="sm">New project</Button>} /></div>
  ),
  "avatar-group": () => (
    <AvatarGroup max={3} people={[{ name: "Asha Rao" }, { name: "Sam Lee" }, { name: "Kim Park" }, { name: "Zed" }, { name: "Mo" }]} />
  ),
  sheet: () => (
    <Sheet>
      <SheetTrigger asChild><Button variant="outline">Open sheet</Button></SheetTrigger>
      <SheetContent side="right">
        <SheetTitle>Filters</SheetTitle>
        <SheetDescription>Narrow the list.</SheetDescription>
      </SheetContent>
    </Sheet>
  ),
  "confirm-dialog": () => (
    <ConfirmDialog trigger={<Button variant="destructive">Delete file</Button>} title="Delete file?" description="This cannot be undone." confirmLabel="Delete" destructive />
  ),
  "hover-card": () => (
    <HoverCard content={<div><p className="font-semibold">Asha Rao</p><p className="text-muted-foreground">Design lead</p></div>}>
      <Button variant="link">@asha</Button>
    </HoverCard>
  ),
  "command-palette": () => <PaletteDemo />,
};
