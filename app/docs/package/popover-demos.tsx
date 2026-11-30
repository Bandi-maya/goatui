"use client";

import type { ReactNode } from "react";
import { NotificationPopover, TooltipToolbar, EventPopover, ChecklistPopover } from "../../../packages/react/src";

const dot = (d: string) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d={d} /></svg>
);

/** Live examples for the popover and tooltip docs pages. */
export const POPOVER_DEMOS: Record<string, () => ReactNode> = {
  "notification-popover": () => (
    <div className="flex justify-center">
      <NotificationPopover
        items={[
          { id: "1", title: "New comment", description: "Maya replied in Button variants", time: "2m", icon: "chat" },
          { id: "2", title: "Build passed", description: "main is green", time: "1h", icon: "check" },
          { id: "3", title: "Weekly digest", time: "1d", icon: "chart", read: true },
        ]}
      />
    </div>
  ),
  "tooltip-toolbar": () => (
    <div className="flex justify-center">
      <TooltipToolbar
        tools={[
          { id: "edit", label: "Edit page", kbd: "E", icon: dot("M3 13l1-3 7-7 2 2-7 7-3 1z") },
          { id: "mark", label: "Bookmark", kbd: "Cmd D", icon: dot("M4 2h8v12l-4-3-4 3z") },
          { id: "share", label: "Share", kbd: "Cmd S", icon: dot("M8 10V2M5 5l3-3 3 3M3 9v5h10V9") },
        ]}
      />
    </div>
  ),
  "event-popover": () => (
    <div className="flex justify-center">
      <EventPopover title="Design sync" time="Today, 3:00 to 3:30 PM" location="Studio room 2 and video call" attendees={["AR", "AM", "BS"]} extraCount={4} />
    </div>
  ),
  "checklist-popover": () => (
    <div className="flex justify-center">
      <ChecklistPopover
        defaultDone={["a"]}
        items={[{ id: "a", label: "Create workspace" }, { id: "b", label: "Invite your team" }, { id: "c", label: "Connect a repo" }]}
      />
    </div>
  ),
};
