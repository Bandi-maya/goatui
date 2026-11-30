"use client";

import * as React from "react";
import type { ReactElement } from "react";
import {
  GlassAvatarGroup,
  GlassBreadcrumb,
  GlassChoiceGroup,
  GlassCodeBlock,
  GlassConsentBanner,
  GlassEmptyState,
  GlassKanbanColumn,
  GlassListRows,
  GlassMiniCalendar,
  GlassPagination,
  GlassSearchHero,
  GlassSearchResults,
  GlassSelectField,
  GlassStatusPill,
  GlassSwitch,
  GlassTable,
  GlassTagInput,
  GlassTextField,
  GlassToastStack,
  type GlassKanbanCard,
  type GlassListRow,
  type GlassToastItem,
} from "@goatui/react";

// Dark stage so the lens has something to refract; the stage itself is neutral black.
const Stage = ({ children }: { children: React.ReactNode }) => <div className="max-w-md rounded-2xl bg-black p-4">{children}</div>;

function TextFieldDemo() {
  const [v, setV] = React.useState("not-an-email");
  const bad = v.length > 0 && !/.+@.+\..+/.test(v);
  return (
    <Stage>
      <GlassTextField label="Work email" type="email" value={v} onChange={(e) => setV(e.target.value)} hint="Used for drops only." error={bad ? "Enter a valid email address" : undefined} />
    </Stage>
  );
}

function ToastDemo() {
  const [toasts, setToasts] = React.useState<GlassToastItem[]>([
    { id: 1, title: "Component copied", description: "GlassModal.tsx is on your clipboard." },
    { id: 2, title: "Theme applied" },
  ]);
  const n = React.useRef(10);
  return (
    <Stage>
      <button type="button" className="mb-3 min-h-11 rounded-full bg-white px-4 text-sm font-medium text-black" onClick={() => setToasts((t) => [...t.slice(-2), { id: n.current++, title: "Saved", description: "Draft saved." }])}>
        Show toast
      </button>
      <GlassToastStack toasts={toasts} onDismiss={(id) => setToasts((t) => t.filter((x) => x.id !== id))} />
    </Stage>
  );
}

function ConsentDemo() {
  const [state, setState] = React.useState<"open" | "accepted" | "declined">("open");
  return (
    <Stage>
      {state === "open" ? (
        <GlassConsentBanner title="Cookies on GOAT UI" description="We use cookies for analytics and to remember your theme." onAccept={() => setState("accepted")} onDecline={() => setState("declined")} />
      ) : (
        <button type="button" className="min-h-11 rounded-full border border-white/30 px-4 text-sm text-white" onClick={() => setState("open")}>
          Choice saved: {state}. Reset
        </button>
      )}
    </Stage>
  );
}

function ListDemo() {
  const [rows, setRows] = React.useState<GlassListRow[]>([
    { id: "profile", title: "Public profile", description: "Anyone can find your components", checked: true },
    { id: "sync", title: "Theme sync", description: "Follow the site theme", checked: true },
    { id: "stats", title: "Usage analytics", description: "Anonymous render counts", checked: false },
  ]);
  return (
    <Stage>
      <GlassListRows rows={rows} onRowChange={(id, on) => setRows((r) => r.map((x) => (x.id === id ? { ...x, checked: on } : x)))} />
    </Stage>
  );
}

function KanbanDemo() {
  const [cards, setCards] = React.useState<GlassKanbanCard[]>([
    { id: "1", title: "Polish theme switcher", tag: "Design" },
    { id: "2", title: "Ship catalog search", tag: "Feature" },
    { id: "3", title: "Fix mobile overflow", tag: "Bug" },
  ]);
  return (
    <Stage>
      <GlassKanbanColumn title="In progress" cards={cards} onToggleDone={(id, done) => setCards((c) => c.map((x) => (x.id === id ? { ...x, done } : x)))} onAddCard={() => setCards((c) => [...c, { id: String(c.length + 1), title: "New card" }])} />
    </Stage>
  );
}

const CODE = `export function Ship() {\n  return <button>Ship it</button>;\n}`;

export const GLASS_FAMILY_DEMOS: Record<string, () => ReactElement> = {
  "glass-text-field": () => <TextFieldDemo />,
  "glass-select-field": () => (
    <Stage>
      <GlassSelectField label="Plan" defaultValue="pro" hint="Billed monthly." options={[{ value: "free", label: "Free - 3 projects" }, { value: "pro", label: "Pro - unlimited" }, { value: "team", label: "Team - shared themes" }]} />
    </Stage>
  ),
  "glass-choice-group": () => (
    <Stage>
      <div className="space-y-3">
        <GlassChoiceGroup legend="Effects" defaultValue={["blur"]} options={[{ value: "blur", label: "Blur" }, { value: "shadow", label: "Shadow" }, { value: "noise", label: "Noise" }]} />
        <GlassChoiceGroup type="radio" legend="Intensity" defaultValue="medium" options={[{ value: "low", label: "Low" }, { value: "medium", label: "Medium" }, { value: "high", label: "High" }]} />
      </div>
    </Stage>
  ),
  "glass-switch": () => (
    <Stage>
      <GlassSwitch label="Live preview" defaultChecked />
    </Stage>
  ),
  "glass-breadcrumb": () => (
    <Stage>
      <GlassBreadcrumb items={[{ label: "Components", href: "#" }, { label: "Liquid glass", href: "#" }, { label: "GlassCard" }]} />
    </Stage>
  ),
  "glass-pagination": () => (
    <Stage>
      <GlassPagination total={7} defaultPage={2} />
    </Stage>
  ),
  "glass-mini-calendar": () => (
    <Stage>
      <GlassMiniCalendar />
    </Stage>
  ),
  "glass-table": () => (
    <Stage>
      <GlassTable
        caption="Components"
        columns={[
          { key: "name", header: "Component" },
          { key: "status", header: "Status", render: (r) => <GlassStatusPill tone={r.status === "live" ? "live" : "neutral"}>{String(r.status)}</GlassStatusPill> },
          { key: "size", header: "Size", align: "right", muted: true },
        ]}
        rows={[
          { name: "glass-navbar", status: "live", size: "4.1 KB" },
          { name: "glass-modal", status: "live", size: "6.8 KB" },
          { name: "glass-table", status: "draft", size: "3.2 KB" },
        ]}
      />
    </Stage>
  ),
  "glass-list-rows": () => <ListDemo />,
  "glass-code-block": () => (
    <Stage>
      <GlassCodeBlock filename="Ship.tsx" code={CODE} />
    </Stage>
  ),
  "glass-search-results": () => (
    <Stage>
      <GlassSearchResults query="glass t" items={[{ id: "modal", title: "GlassModal", description: "Dialog with backdrop blur" }, { id: "tip", title: "GlassTooltip", description: "Hover and focus tooltip" }, { id: "toast", title: "GlassToast", description: "Auto-dismissing notification" }]} />
    </Stage>
  ),
  "glass-empty-state": () => (
    <Stage>
      <GlassEmptyState title="No components match" description="Try a different search, or clear the filters." actionLabel="Clear filters" />
    </Stage>
  ),
  "glass-toast": () => <ToastDemo />,
  "glass-consent-banner": () => <ConsentDemo />,
  "glass-search-hero": () => (
    <Stage>
      <GlassSearchHero placeholder="Search components..." shortcut="/" />
    </Stage>
  ),
  "glass-kanban-column": () => <KanbanDemo />,
  "glass-tag-input": () => (
    <Stage>
      <GlassTagInput label="Tags" defaultValue={["glass", "themes"]} hint="Enter adds, Backspace removes the last tag." />
    </Stage>
  ),
  "glass-avatar-group": () => (
    <Stage>
      <GlassAvatarGroup max={4} people={[{ name: "Bandi Maya", online: true }, { name: "Asha K", online: true }, { name: "Ravi S", online: false }, { name: "Nina T", online: true }, { name: "Om P" }, { name: "Lee W" }, { name: "Zed R" }]} />
    </Stage>
  ),
};
