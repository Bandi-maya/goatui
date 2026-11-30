"use client";

import * as React from "react";
import {
  ActionMenu,
  Button,
  ClosableTabs,
  CommandDialog,
  ConfirmModal,
  ContextMenuArea,
  Lightbox,
  MenuList,
  PillTabs,
  PromptModal,
  RadialMenu,
  ScrollableTabs,
  SlideSheet,
  StepModal,
  UnderlineTabs,
  VerticalTabs,
  type MenuEntry,
  type TabItem,
  ChoiceMenu,
  CoachmarkTour,
  ConsentBar,
  DetentSheet,
  DockMenu,
  FeedbackModal,
  FolderTabs,
  FullScreenMenu,
  GridMenu,
  HoverCard,
  ActionSheet,
  KanbanBoard,
  Tilt3D,
  EqualizerTabs,
  Drawer,
  NotificationList,
  type KanbanColumn,
  type NotificationItem,
  MegaMenu,
  Modal,
  Popconfirm,
  ProgressModal,
  SessionTimeoutModal,
  ShareSheet,
  ShortcutsDialog,
  SpeedDial,
  StepTabs,
  TreeMenu,
  TriggerMenu,
} from "@goatui/react";

const tabs: TabItem[] = [
  { value: "overview", label: "Overview", content: <p className="text-sm text-muted-foreground">Project summary and recent changes.</p> },
  { value: "activity", label: "Activity", badge: 4, content: <p className="text-sm text-muted-foreground">Four new events since yesterday.</p> },
  { value: "billing", label: "Billing", disabled: true, content: null },
  { value: "settings", label: "Settings", content: <p className="text-sm text-muted-foreground">Name, members and danger zone.</p> },
];

const menu: MenuEntry[] = [
  { type: "label", label: "File" },
  { id: "rename", label: "Rename", shortcut: "F2" },
  { id: "pin", label: "Pinned", checked: true },
  { id: "share", label: "Share", children: [{ id: "link", label: "Copy link" }, { id: "mail", label: "Email" }] },
  { type: "separator" },
  { id: "delete", label: "Delete", danger: true },
];

function Pair({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-center gap-3">{children}</div>;
}

function ClosableDemo() {
  const [list, setList] = React.useState<TabItem[]>([
    { value: "a", label: "index.ts", content: <p className="text-sm text-muted-foreground">export * from "./app"</p> },
    { value: "b", label: "app.tsx", content: <p className="text-sm text-muted-foreground">export function App() {"{}"}</p> },
  ]);
  return (
    <ClosableTabs
      items={list}
      onClose={(v) => setList((l) => l.filter((i) => i.value !== v))}
      onAdd={() => setList((l) => [...l, { value: `n${Date.now()}`, label: "untitled", content: <p className="text-sm text-muted-foreground">Empty file</p> }])}
    />
  );
}

type Part = "confirm" | "prompt" | "steps" | "lightbox" | "sheet";
function ModalsDemo({ part }: { part: Part }) {
  const [prompt, setPrompt] = React.useState(false);
  const [lb, setLb] = React.useState(false);
  const [steps, setSteps] = React.useState(false);
  const [name, setName] = React.useState("Untitled");
  return (
    <Pair>
      {part === "confirm" && <ConfirmModal trigger={<Button variant="destructive">Delete project</Button>} title="Delete project?" description="This cannot be undone." tone="danger" confirmLabel="Delete" />}
      {part === "prompt" && (
        <>
          <Button variant="outline" onClick={() => setPrompt(true)}>Rename ({name})</Button>
          <PromptModal open={prompt} onOpenChange={setPrompt} title="Rename" label="Name" defaultValue={name} onSubmit={setName} />
        </>
      )}
      {part === "steps" && (
        <>
      <Button variant="outline" onClick={() => setSteps(true)}>Setup flow</Button>
      <StepModal
        open={steps}
        onOpenChange={setSteps}
        title="Set up workspace"
        steps={[
          { id: "1", title: "Name", content: <p className="text-sm">Pick a workspace name.</p> },
          { id: "2", title: "Invite", content: <p className="text-sm">Add teammates by email.</p> },
          { id: "3", title: "Done", content: <p className="text-sm">You are ready to go.</p> },
        ]}
      />
        </>
      )}
      {part === "lightbox" && (
        <>
      <Button variant="outline" onClick={() => setLb(true)}>Open viewer</Button>
      <Lightbox
        open={lb}
        onOpenChange={setLb}
        loop
        images={[
          { src: "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="480"><rect width="800" height="480" fill="#d9c8ab"/><circle cx="400" cy="240" r="120" fill="#b09468"/></svg>'), alt: "Warm plate", caption: "Warm plate" },
          { src: "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="480"><rect width="800" height="480" fill="#c9d6dc"/><rect x="260" y="120" width="280" height="240" rx="24" fill="#7a9aa8"/></svg>'), alt: "Cool block", caption: "Cool block" },
        ]}
      />
        </>
      )}
      {part === "sheet" && (
        <>
      <SlideSheet side="right" trigger={<Button>Filters</Button>} title="Filters" description="Narrow the list." footer={<Button>Apply</Button>}>
        <p className="text-sm text-muted-foreground">Status, owner and date filters go here.</p>
      </SlideSheet>
      <SlideSheet side="bottom" trigger={<Button variant="secondary">Bottom sheet</Button>} title="Share">
        <p className="text-sm text-muted-foreground">Mobile-style sheet with a grab handle.</p>
      </SlideSheet>
        </>
      )}
    </Pair>
  );
}

function FeedbackModalDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Rate us</Button>
      <FeedbackModal open={open} onOpenChange={setOpen} onSubmit={() => {}} />
    </>
  );
}

const muted = "text-sm text-muted-foreground";

function ProgressDemo() {
  const [open, setOpen] = React.useState(false);
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    if (!open) return;
    setN(0);
    const t = setInterval(() => setN((x) => Math.min(x + 1, 4)), 900);
    return () => clearInterval(t);
  }, [open]);
  const labels = ["Upload files", "Scan for errors", "Convert", "Publish"];
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Start import</Button>
      <ProgressModal open={open} onOpenChange={setOpen} title="Importing" onCancel={() => setOpen(false)} tasks={labels.map((l, i) => ({ id: l, label: l, status: i < n ? "done" : i === n ? "active" : "pending" }))} />
    </>
  );
}
function TimeoutDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Simulate timeout</Button>
      <SessionTimeoutModal open={open} seconds={20} onStay={() => setOpen(false)} onExpire={() => setOpen(false)} />
    </>
  );
}
function TourDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="flex flex-wrap gap-2">
      <Button id="tour-a" variant="outline">Create</Button>
      <Button id="tour-b" variant="outline">Share</Button>
      <Button onClick={() => setOpen(true)}>Start tour</Button>
      <CoachmarkTour open={open} onClose={() => setOpen(false)} steps={[{ target: "#tour-a", title: "Create", body: "Start a new project here." }, { target: "#tour-b", title: "Share", body: "Invite people when you are ready." }]} />
    </div>
  );
}
function TriggerDemo() {
  return <TriggerMenu aria-label="Notes" placeholder="Type / for commands" options={[{ id: "h1", label: "Heading 1", description: "Big section title", insert: "# " }, { id: "todo", label: "Todo list", insert: "- [ ]" }, { id: "quote", label: "Quote", insert: ">" }]} />;
}
const gridItems = ["Mail", "Docs", "Maps", "Photos", "Chat", "Notes"].map((l) => ({ id: l, label: l, icon: l[0] }));
const socials = [["Mail", "M"], ["Message", "S"], ["Copy link", "L"], ["Save", "D"]].map(([l, i]) => ({ id: l, label: l, icon: i }));

const GALLERY_EXTRA: Record<string, () => React.ReactElement> = {
  "folder-tabs": () => <FolderTabs items={tabs} />,
  "step-tabs": () => <StepTabs linear items={[{ value: "cart", label: "Cart", content: <p className={muted}>Review items.</p> }, { value: "ship", label: "Shipping", content: <p className={muted}>Where should it go?</p> }, { value: "pay", label: "Payment", content: <p className={muted}>Choose a method.</p> }]} />,
  "choice-menu": () => (
    <div className="flex flex-wrap gap-3">
      <ChoiceMenu placeholder="Language" options={[{ value: "en", label: "English" }, { value: "hi", label: "Hindi" }, { value: "te", label: "Telugu" }]} defaultValue="en" />
      <ChoiceMenu multiple placeholder="Filters" options={[{ value: "open", label: "Open" }, { value: "mine", label: "Assigned to me" }, { value: "late", label: "Overdue" }]} />
    </div>
  ),
  "tree-menu": () => <TreeMenu className="max-w-xs" defaultExpanded={["docs"]} nodes={[{ id: "docs", label: "Docs", children: [{ id: "intro", label: "Introduction" }, { id: "api", label: "API", children: [{ id: "auth", label: "Auth" }] }] }, { id: "blog", label: "Blog" }]} />,
  "grid-menu": () => <GridMenu trigger={<Button variant="outline">Apps</Button>} items={gridItems} />,
  "mega-menu": () => <MegaMenu items={[{ id: "p", label: "Products", sections: [{ title: "Build", links: [{ label: "Editor", href: "#", description: "Write and preview" }, { label: "Themes", href: "#", description: "Eight token themes" }] }, { title: "Ship", links: [{ label: "Deploy", href: "#" }] }] }, { id: "d", label: "Docs", href: "#" }]} />,
  "dock-menu": () => <DockMenu items={[{ id: "h", label: "Home", icon: "H", active: true }, { id: "m", label: "Mail", icon: "M" }, { id: "c", label: "Calendar", icon: "C" }, { id: "n", label: "Notes", icon: "N" }]} />,
  "speed-dial": () => <div className="h-56 pt-40"><SpeedDial actions={[{ id: "a", label: "Add", icon: "A" }, { id: "u", label: "Upload", icon: "U" }, { id: "s", label: "Scan", icon: "S" }]} /></div>,
  "trigger-menu": () => <TriggerDemo />,
  "full-screen-menu": () => <FullScreenMenu trigger={<Button variant="outline">Open menu</Button>} items={[{ id: "w", label: "Work" }, { id: "a", label: "About" }, { id: "c", label: "Contact" }]} footer="hello@example.com" />,
  "kanban-board": () => { const [cols, setCols] = React.useState<KanbanColumn[]>([{ id: "todo", title: "To do", cards: [{ id: "a", title: "Write docs" }, { id: "b", title: "Fix bug", tags: ["bug"] }] }, { id: "doing", title: "Doing", cards: [{ id: "c", title: "Ship tabs" }] }, { id: "done", title: "Done", cards: [] }]); return <KanbanBoard columns={cols} onColumnsChange={setCols} wipLimits={{ doing: 3 }} />; },
  "tilt-3d": () => <Tilt3D glare className="w-60 rounded-2xl border border-border bg-card p-6"><p className="font-semibold">Hover me</p><p className="text-sm text-muted-foreground">I tilt toward the pointer.</p></Tilt3D>,
  "equalizer-tabs": () => <EqualizerTabs items={[{ value: "songs", label: "Songs", content: "Songs" }, { value: "podcasts", label: "Podcasts", content: "Podcasts" }, { value: "live", label: "Live", content: "Live" }]} />,
  "drawer": () => <div className="flex gap-2">{(["left", "right", "bottom"] as const).map((s) => <Drawer key={s} side={s} title={`${s} drawer`} description="Swipe toward the edge to close." trigger={<button className="rounded-md border border-input px-3 py-1.5 text-sm">{s}</button>}><p className="text-sm">Drawer content</p></Drawer>)}</div>,
  "notification-list": () => { const [items, setItems] = React.useState<NotificationItem[]>([{ id: "1", title: "Build passed", body: "main is green", time: "2m ago", group: "Today" }, { id: "2", title: "New comment", body: "Maya replied", time: "1h ago", group: "Today" }, { id: "3", title: "Weekly report", time: "Mon", read: true, group: "Earlier" }]); return <NotificationList items={items} onOpen={(n) => setItems((l) => l.map((x) => x.id === n.id ? { ...x, read: true } : x))} onDismiss={(id) => setItems((l) => l.filter((x) => x.id !== id))} onMarkAllRead={() => setItems((l) => l.map((x) => ({ ...x, read: true })))} />; },
  "action-sheet": () => <ActionSheet title="Photo" trigger={<button className="rounded-md border border-input px-3 py-1.5 text-sm">Options</button>} actions={[{ id: "share", label: "Share" }, { id: "copy", label: "Copy link" }, { id: "del", label: "Delete", destructive: true }]} onSelect={() => {}} />,
  "hover-card": () => <HoverCard content={<><p className="text-sm font-semibold">Maya</p><p className={muted}>Builds component libraries. Joined 2026.</p></>}><a href="#" className="underline underline-offset-4">@maya</a></HoverCard>,
  popconfirm: () => <Popconfirm trigger={<Button variant="outline">Remove row</Button>} title="Remove this row?" description="You can add it back later." tone="danger" onConfirm={() => {}} />,
  modal: () => (
    <div className="flex flex-wrap gap-2">
      {(["default", "glass", "brutalist", "gradient", "cinema"] as const).map((a) => (
        <Modal key={a} appearance={a} trigger={<Button variant="outline">{a}</Button>} title={`${a} modal`} description="Same component, different appearance." footer={<Button>Got it</Button>}>
          <p className="text-sm">Any content goes here.</p>
        </Modal>
      ))}
    </div>
  ),
  "session-timeout-modal": () => <TimeoutDemo />,
  "progress-modal": () => <ProgressDemo />,
  "feedback-modal": () => <FeedbackModalDemo />,
  "share-sheet": () => <ShareSheetDemo />,
  "shortcuts-dialog": () => <ShortcutsDialog groups={[{ title: "General", shortcuts: [{ label: "Search", keys: ["Ctrl", "K"] }, { label: "Help", keys: ["?"] }] }, { title: "Editing", shortcuts: [{ label: "Undo", keys: ["Ctrl", "Z"] }] }]} defaultOpen={false} />,
  "consent-bar": () => <ConsentBar fixed={false} title="Cookies" message="We use cookies to remember your theme." />,
  "detent-sheet": () => <DetentSheet title="Places" height={360} className="rounded-xl border border-border"><p className={muted}>Drag the handle, click it, or use arrow keys.</p></DetentSheet>,
  "coachmark-tour": () => <TourDemo />,
};

export const GALLERY_DEMOS: Record<string, () => React.ReactElement> = {
  ...GALLERY_EXTRA,
  "underline-tabs": () => <UnderlineTabs items={tabs} />,
  "pill-tabs": () => <PillTabs items={tabs} />,
  "vertical-tabs": () => <VerticalTabs items={tabs} />,
  "scrollable-tabs": () => (
    <ScrollableTabs className="max-w-sm" items={["January", "February", "March", "April", "May", "June", "July", "August"].map((m) => ({ value: m, label: m, content: <p className="text-sm text-muted-foreground">{m} report</p> }))} />
  ),
  "closable-tabs": () => <ClosableDemo />,
  "action-menu": () => <ActionMenu trigger={<Button variant="outline">Actions</Button>} entries={menu} />,
  "context-menu-area": () => (
    <ContextMenuArea entries={menu}>
      <div className="grid h-32 place-items-center rounded-xl border border-dashed border-border text-sm text-muted-foreground">Right-click here</div>
    </ContextMenuArea>
  ),
  "menu-list": () => <MenuList className="max-w-xs" label="Settings" entries={[{ id: "profile", label: "Profile" }, { id: "billing", label: "Billing" }, { id: "team", label: "Team", shortcut: "G T" }, { type: "separator" }, { id: "out", label: "Sign out", danger: true }]} />,
  "command-dialog": () => (
    <CommandDialog
      items={[
        { id: "new", label: "New file", group: "File", shortcut: "Ctrl N" },
        { id: "open", label: "Open file", group: "File", shortcut: "Ctrl O" },
        { id: "theme", label: "Toggle theme", group: "View", keywords: ["dark", "light"] },
      ]}
      trigger={<Button variant="outline">Open palette (Ctrl K)</Button>}
    />
  ),
  "radial-menu": () => <RadialMenu items={[{ id: "a", label: "Photo", icon: "P" }, { id: "b", label: "Video", icon: "V" }, { id: "c", label: "File", icon: "F" }, { id: "d", label: "Note", icon: "N" }]} />,
  "confirm-modal": () => <ModalsDemo part="confirm" />,
  "prompt-modal": () => <ModalsDemo part="prompt" />,
  "slide-sheet": () => <ModalsDemo part="sheet" />,
  lightbox: () => <ModalsDemo part="lightbox" />,
  "step-modal": () => <ModalsDemo part="steps" />,
};

function ShareSheetDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Share</Button>
      <ShareSheet open={open} onOpenChange={setOpen} url="https://goatui.vercel.app" targets={socials} onShare={() => setOpen(false)} />
    </>
  );
}
