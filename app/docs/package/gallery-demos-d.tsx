"use client";

import * as React from "react";
import { ActivityFeed, CheckboxTree, ErrorPage, ErrorState, List, ListItem, ReorderList, type ReorderListItem, Steps, SwitchField, ToggleGroup } from "@goatui/react";

function ReorderDemo() {
  const [items, setItems] = React.useState<ReorderListItem[]>([{ id: "a", label: "Design" }, { id: "b", label: "Build" }, { id: "c", label: "Ship" }]);
  return <div className="max-w-xs"><ReorderList items={items} onReorder={setItems} /></div>;
}

/** Demos keyed by docs slug: Switches/Toggles/Checkboxes, Empty/Error, Timelines, Lists. */
export const GALLERY_DEMOS_D: Record<string, () => React.ReactElement> = {
  "switch-field": () => (
    <div className="grid max-w-sm gap-3">
      <SwitchField label="Email alerts" description="A weekly digest, no spam." defaultChecked />
      <SwitchField label="Dark mode" switchFirst />
    </div>
  ),
  "toggle-group": () => (
    <div className="grid gap-4">
      <ToggleGroup aria-label="Alignment" defaultValue="l" options={[{ value: "l", label: "Left" }, { value: "c", label: "Center" }, { value: "r", label: "Right" }]} />
      <ToggleGroup type="multiple" aria-label="Text style" defaultValue={["b"]} options={[{ value: "b", label: "Bold" }, { value: "i", label: "Italic" }, { value: "u", label: "Underline" }]} />
    </div>
  ),
  "checkbox-tree": () => (
    <CheckboxTree label="All permissions" defaultValue={["read"]} items={[{ value: "read", label: "Read" }, { value: "write", label: "Write" }, { value: "admin", label: "Admin", disabled: true }]} />
  ),
  "error-page": () => (
    <ErrorPage className="min-h-0 py-10" code="404" title="Page not found" description="The page you are looking for moved or never existed." actions={<a className="text-sm font-medium text-primary underline" href="#">Go home</a>} />
  ),
  "error-state": () => (
    <div className="max-w-sm"><ErrorState description="We could not load your orders." onRetry={() => new Promise((r) => setTimeout(r, 800))} /></div>
  ),
  steps: () => (
    <div className="grid max-w-lg gap-8">
      <Steps current={1} steps={[{ label: "Account" }, { label: "Plan", description: "Pick one" }, { label: "Pay" }]} />
      <Steps orientation="vertical" current={2} steps={[{ label: "Order placed" }, { label: "Packed" }, { label: "Shipped" }, { label: "Delivered" }]} />
    </div>
  ),
  "activity-feed": () => (
    <div className="max-w-md">
      <ActivityFeed events={[
        { id: "1", actor: "Asha Rao", action: "commented on Design review", at: "2026-11-28T10:30:00", detail: "Looks good, ship it." },
        { id: "2", actor: "Sam Lee", action: "merged a pull request", at: "2026-11-28T08:10:00" },
        { id: "3", actor: "Kim Park", action: "opened an issue", at: "2026-11-27T16:45:00" },
      ]} />
    </div>
  ),
  list: () => (
    <div className="max-w-sm">
      <List>
        <ListItem title="Inbox" subtitle="12 unread" trailing="now" onSelect={() => {}} selected />
        <ListItem title="Drafts" subtitle="3 saved" trailing="2h" onSelect={() => {}} />
        <ListItem title="Archive" subtitle="Read only" />
      </List>
    </div>
  ),
  "reorder-list": () => <ReorderDemo />,
};
