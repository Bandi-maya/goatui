"use client";

import type { ReactNode } from "react";
import {
  LedgerAccordion,
  DossierAccordion,
  CardStackAccordion,
  RuleLinesAccordion,
  StepperAccordion,
  SignalAccordion,
  TimelineAccordion,
  FaqSearchAccordion,
  ChipCloudAccordion,
  MediaRowsAccordion,
  ProgressAccordion,
  CommandListAccordion,
  HorizontalAccordion,
  MosaicAccordion,
  TreeAccordion,
  ReorderAccordion,
  ChecklistAccordion,
  SwipeActionsAccordion,
  ReviewsAccordion,
  CompareAccordion,
  ActivityAccordion,
  PaletteAccordion,
  StatusBoardAccordion,
  DataRowsAccordion,
  NotificationsAccordion,
  TracklistAccordion,
  FilesAccordion,
  RecipeAccordion,
  SpecSheetAccordion,
  MasterDetailAccordion,
} from "../../../packages/react/src";

const faq = [
  { value: "a", title: "What do I copy?", content: "One component file. Paste it in and it renders." },
  { value: "b", title: "Does it need a theme?", content: "It reads the GoatUI tokens, so any theme works." },
  { value: "c", title: "Can I restyle it?", content: "Pass className, or edit the token values." },
];

const wrap = (node: ReactNode) => <div className="mx-auto w-full max-w-md">{node}</div>;

/** Live examples for the accordion family docs pages. */
export const ACCORDION_DEMOS: Record<string, () => ReactNode> = {
  "ledger-accordion": () => wrap(<LedgerAccordion items={faq} defaultValue="a" />),
  "dossier-accordion": () =>
    wrap(
      <DossierAccordion
        defaultValue="brand"
        files={[
          { value: "brand", title: "Brand assets", children: [{ value: "logo", title: "Logotype", content: "Primary and mono marks." }, { value: "color", title: "Color", content: "Core palette tokens." }] },
          { value: "legal", title: "Legal", children: [{ value: "tm", title: "Trademark use", content: "Where the wordmark may appear." }] },
        ]}
      />
    ),
  "card-stack-accordion": () =>
    wrap(
      <CardStackAccordion
        defaultValue={["setup"]}
        items={[
          { value: "setup", tag: "Guide", title: "Getting set up", lines: ["Create a workspace", "Invite your team", "Connect your tools"] },
          { value: "billing", tag: "Guide", title: "Billing, plainly", lines: ["Seats are per editor", "Viewers are free"] },
        ]}
      />
    ),
  "rule-lines-accordion": () => wrap(<RuleLinesAccordion items={faq} defaultValue="b" />),
  "stepper-accordion": () =>
    wrap(
      <StepperAccordion
        steps={[
          { value: "s", title: "Sketch", content: "Rough frames until the flow reads in five seconds." },
          { value: "p", title: "Prototype", content: "Wire the real component with placeholder data." },
          { value: "sh", title: "Ship", content: "Freeze the API and write the snippet." },
        ]}
      />
    ),
  "signal-accordion": () =>
    wrap(
      <SignalAccordion
        items={[
          { value: "m", title: "Mentions", badge: 4, icon: "@", content: "Priya and two others mentioned you." },
          { value: "a", title: "Alerts", badge: 2, icon: "!", content: "Deploy quota at 80%." },
          { value: "o", title: "Orders", badge: 7, icon: "#", content: "Seven orders ready to pack." },
        ]}
      />
    ),
  "timeline-accordion": () =>
    wrap(
      <TimelineAccordion
        defaultValue="b"
        items={[
          { value: "a", date: "Mar 04", title: "First sketches", content: "Paper explorations of the rail." },
          { value: "b", date: "Mar 19", title: "Motion pass", content: "Every tween became a spring." },
          { value: "c", date: "Apr 27", title: "Release", content: "Thirty variants, free to copy." },
        ]}
      />
    ),
  "faq-search-accordion": () =>
    wrap(
      <FaqSearchAccordion
        items={[
          { value: "a", question: "How do I install it?", answer: "Copy the file into your project." },
          { value: "b", question: "Is it themeable?", answer: "Yes, through GoatUI tokens." },
          { value: "c", question: "Does it support dark mode?", answer: "All eight themes are supported." },
        ]}
      />
    ),
  "chip-cloud-accordion": () =>
    wrap(
      <ChipCloudAccordion
        defaultValue="l"
        groups={[
          { value: "l", title: "Languages", chips: ["TypeScript", "Go", "Rust", "Python", "Swift"] },
          { value: "t", title: "Tools", chips: ["Vite", "Vitest", "Tailwind"] },
        ]}
      />
    ),
  "media-rows-accordion": () =>
    wrap(
      <MediaRowsAccordion
        items={[
          { value: "a", title: "Launch crew", people: ["PM", "JB", "TW"], description: "Three people shipping the release." },
          { value: "b", title: "Design review", people: ["AK", "LS"], description: "Weekly critique with the design team." },
        ]}
      />
    ),
  "progress-accordion": () =>
    wrap(
      <ProgressAccordion
        defaultValue="s"
        items={[
          { value: "s", title: "Storage", percent: 72, breakdown: [["Photos", "40 GB"], ["Docs", "12 GB"]] },
          { value: "b", title: "Bandwidth", percent: 38, breakdown: [["Used", "380 GB"], ["Limit", "1 TB"]] },
        ]}
      />
    ),
  "command-list-accordion": () =>
    wrap(
      <CommandListAccordion
        items={[
          { value: "a", title: "Open palette", shortcut: "Cmd K", content: "Opens the command bar." },
          { value: "b", title: "Go to dashboard", shortcut: "G D", content: "Jumps to the dashboard." },
          { value: "c", title: "Show shortcuts", shortcut: "?", content: "Lists every shortcut." },
        ]}
      />
    ),
  "horizontal-accordion": () =>
    wrap(
      <HorizontalAccordion
        panels={[
          { value: "s", key: "S", title: "Sketch", description: "Lo-fi frames." },
          { value: "b", key: "B", title: "Build", description: "Real components." },
          { value: "p", key: "P", title: "Polish", description: "Tokens and a11y." },
        ]}
      />
    ),
  "mosaic-accordion": () =>
    wrap(
      <MosaicAccordion
        tiles={[
          { value: "a", title: "Speed", description: "Springs on the compositor." },
          { value: "b", title: "Tokens", description: "Theme variables only." },
          { value: "c", title: "A11y", description: "Real buttons and regions." },
          { value: "d", title: "Types", description: "Strict TypeScript props." },
        ]}
      />
    ),
  "tree-accordion": () =>
    wrap(
      <TreeAccordion
        defaultValue={["src"]}
        nodes={[
          { name: "src", children: [{ name: "components", children: [{ name: "button.tsx" }] }, { name: "index.ts" }] },
          { name: "package.json" },
        ]}
      />
    ),
  "reorder-accordion": () => wrap(<ReorderAccordion items={[{ id: "a", title: "Ship docs", tag: "P1" }, { id: "b", title: "Fix focus ring", tag: "P2" }, { id: "c", title: "Write tests", tag: "P2" }]} />),
  "checklist-accordion": () => wrap(<ChecklistAccordion items={[{ id: "1", title: "Draft the brief" }, { id: "2", title: "Review with design", done: true }, { id: "3", title: "Send for sign off" }]} />),
  "swipe-actions-accordion": () => wrap(<SwipeActionsAccordion rows={[{ id: "1", title: "Invoice 104", meta: "$420" }, { id: "2", title: "Invoice 105", meta: "$96" }]} />),
  "reviews-accordion": () =>
    wrap(
      <ReviewsAccordion
        defaultValue="p"
        reviews={[
          { value: "p", author: "Priya M.", stars: 5, title: "Replaced our accordion set", body: "Dropped into the settings page in an afternoon." },
          { value: "j", author: "Jonas B.", stars: 4, title: "Great defaults", body: "Recoloring took one token edit." },
        ]}
      />
    ),
  "compare-accordion": () =>
    wrap(
      <CompareAccordion
        columns={["Free", "Pro"]}
        defaultValue="core"
        groups={[
          { value: "core", title: "Core", rows: [{ label: "Projects", included: [true, true] }, { label: "SSO", included: [false, true] }] },
          { value: "ai", title: "Extras", rows: [{ label: "Audit log", included: [false, true] }] },
        ]}
      />
    ),
  "activity-accordion": () =>
    wrap(
      <ActivityAccordion
        defaultValue="t"
        days={[
          { value: "t", day: "Today", live: true, entries: [{ time: "09:12", text: "Deploy finished" }, { time: "08:40", text: "Priya commented" }] },
          { value: "y", day: "Yesterday", entries: [{ time: "17:05", text: "Release tagged" }] },
        ]}
      />
    ),
  "palette-accordion": () => wrap(<PaletteAccordion commands={[{ id: "1", title: "Open settings", shortcut: "Cmd ," }, { id: "2", title: "New file", shortcut: "Cmd N" }, { id: "3", title: "Sign out" }]} />),
  "status-board-accordion": () =>
    wrap(
      <StatusBoardAccordion
        defaultValue={["todo"]}
        groups={[
          { value: "todo", title: "To do", items: ["Write copy", "Pick icons"] },
          { value: "doing", title: "In progress", items: ["Build hero"] },
          { value: "blocked", title: "Blocked", tone: "destructive", items: ["Legal review"] },
        ]}
      />
    ),
  "data-rows-accordion": () =>
    wrap(
      <DataRowsAccordion
        rows={[
          { value: "h", name: "Homepage", figure: "12,480", delta: "+12%", up: true, cells: [["Bounce", "32%"], ["Time", "1:42"], ["Exits", "18%"]] },
          { value: "p", name: "Pricing", figure: "4,120", delta: "-3%", cells: [["Bounce", "41%"], ["Time", "2:10"], ["Exits", "22%"]] },
        ]}
      />
    ),
  "notifications-accordion": () =>
    wrap(<NotificationsAccordion items={[{ id: "1", title: "New comment", description: "Priya replied to your doc", time: "2m", unread: true, icon: "chat" }, { id: "2", title: "Build passed", description: "main is green", time: "1h", icon: "box" }]} />),
  "tracklist-accordion": () =>
    wrap(<TracklistAccordion defaultValue="b" tracks={[{ value: "a", title: "Dawn", artist: "Nova", length: "3:42" }, { value: "b", title: "Dusk", artist: "Nova", length: "4:01" }, { value: "c", title: "Night", artist: "Kite", length: "2:58" }]} />),
  "files-accordion": () =>
    wrap(
      <FilesAccordion
        defaultValue="d"
        folders={[
          { value: "d", name: "Designs", size: "12.4 MB", files: [{ name: "hero.png", size: "2.1 MB", icon: "image" }, { name: "specs.pdf", size: "640 KB" }] },
          { value: "r", name: "Reports", size: "3.2 MB", files: [{ name: "q3.csv", size: "88 KB", icon: "chart" }] },
        ]}
      />
    ),
  "recipe-accordion": () =>
    wrap(
      <RecipeAccordion
        steps={[
          { value: "p", title: "Prep the stock", seconds: 90, content: "Chop and sweat the aromatics." },
          { value: "c", title: "Simmer", seconds: 600, content: "Keep it at a bare bubble." },
          { value: "s", title: "Season", seconds: 30, content: "Taste, then adjust." },
        ]}
      />
    ),
  "spec-sheet-accordion": () =>
    wrap(
      <SpecSheetAccordion
        rows={[
          { value: "f", label: "Format", summary: "TSX", detail: "One component file per variant." },
          { value: "m", label: "Motion", summary: "Springs", detail: "Stiffness 120 to 700, damping 18 to 34." },
          { value: "a", label: "A11y", summary: "AA", detail: "Real buttons, aria-expanded and focus rings." },
        ]}
      />
    ),
  "master-detail-accordion": () =>
    wrap(
      <MasterDetailAccordion
        defaultValue="a"
        items={[
          { value: "a", title: "Authentication", category: "Core", detail: "Email links, passkeys and SSO." },
          { value: "b", title: "Billing", category: "Core", detail: "Seats, invoices and tax." },
          { value: "c", title: "Webhooks", category: "API", detail: "Signed events with retries." },
        ]}
      />
    ),
};
