"use client";

import * as React from "react";
import { CmdActionPreview, CmdArgInput, CmdBreadcrumb, CmdEmptyResults, CmdGroupHeading, CmdKeyHintBar, CmdPinToggle, CmdRecentRow, CmdResultRow, CmdScopeChips, CmdSkeletonRows, CmdUndoToast } from "@goatui/react";

const ITEMS = [{ id: "a", label: "Open settings", detail: "Page", keys: ["Ctrl", ","] }, { id: "b", label: "Set a reminder", detail: "Action", keys: ["R"] }, { id: "c", label: "Reset password", detail: "Account" }];

function PaletteDemo() {
  const [scope, setScope] = React.useState("all");
  const [q, setQ] = React.useState("set");
  const [active, setActive] = React.useState(0);
  const rows = ITEMS.filter((i) => i.label.toLowerCase().includes(q.trim().toLowerCase()));
  const cur = rows[Math.min(active, rows.length - 1)];
  return (
    <div className="grid max-w-3xl gap-3 sm:grid-cols-[1fr_14rem]">
      <div className="rounded-xl border border-border bg-popover text-popover-foreground">
        <div className="grid gap-2 p-3">
          <input aria-label="Search commands" value={q} onChange={(e) => { setQ(e.target.value); setActive(0); }} className="min-h-9 rounded-md border border-input bg-background px-2 text-sm" />
          <CmdScopeChips value={scope} onValueChange={setScope} scopes={[{ id: "all", label: "All", count: 3 }, { id: "files", label: "Files" }, { id: "people", label: "People" }]} />
        </div>
        <div role="listbox" aria-label="Results" className="px-1">
          <CmdGroupHeading title="Commands" count={rows.length} />
          {rows.map((r, i) => <CmdResultRow key={r.id} label={r.label} detail={r.detail} query={q} active={i === active} onSelect={() => setActive(i)} />)}
        </div>
        {rows.length === 0 && <CmdEmptyResults query={q} suggestions={["settings", "reminder"]} onSuggestion={setQ} />}
        <CmdKeyHintBar className="mt-2" hints={[{ keys: ["↑", "↓"], label: "Navigate" }, { keys: ["Enter"], label: "Run" }, { keys: ["Esc"], label: "Close" }]} />
      </div>
      <CmdActionPreview title={cur?.label} description={cur ? "Runs this command now." : undefined} details={cur ? [{ label: "Type", value: cur.detail }] : []} keys={cur?.keys} />
    </div>
  );
}
function NestedDemo() {
  const [path, setPath] = React.useState(["Theme", "Dark"]);
  return <div className="max-w-sm rounded-xl border border-border bg-popover"><CmdBreadcrumb path={path} onNavigate={(i) => setPath(path.slice(0, i + 1))} /></div>;
}
function PinDemo() {
  const [p, setP] = React.useState(false);
  return <div className="flex max-w-xs items-center justify-between rounded-lg border border-border px-3 py-1 text-sm">Archive<CmdPinToggle label="Archive" pinned={p} onPinnedChange={setP} /></div>;
}
function ToastDemo() {
  const [show, setShow] = React.useState(true);
  return show ? <CmdUndoToast message="Archived 3 items" duration={0} onAction={() => setShow(false)} onDismiss={() => setShow(false)} /> : <button type="button" className="min-h-9 rounded-md border border-border px-3 text-sm" onClick={() => setShow(true)}>Show toast again</button>;
}

/** Demos keyed by docs slug: command palette and quick actions. */
export const GALLERY_DEMOS_M: Record<string, () => React.ReactElement> = {
  "cmd-group-heading": () => <div className="max-w-xs rounded-xl border border-border"><CmdGroupHeading title="Files" count={3} /></div>,
  "cmd-recent-row": () => <div className="max-w-sm"><CmdRecentRow label="Open settings" keys={["Ctrl", ","]} onSelect={() => {}} /><CmdRecentRow label="New document" keys={["Ctrl", "N"]} onSelect={() => {}} /></div>,
  "cmd-arg-input": () => <div className="max-w-md rounded-xl border border-border"><CmdArgInput command="Rename" placeholder="New name" onSubmit={() => {}} /></div>,
  "cmd-empty-results": () => <div className="max-w-sm rounded-xl border border-border"><CmdEmptyResults query="zzz" suggestions={["settings", "help", "reminder"]} /></div>,
  "cmd-action-preview": () => <div className="max-w-xs"><CmdActionPreview title="Archive" description="Moves the selected items out of your inbox." details={[{ label: "Affects", value: "3 items" }, { label: "Undo", value: "6 seconds" }]} keys={["E"]} /></div>,
  "cmd-scope-chips": () => <CmdScopeChips defaultValue="all" scopes={[{ id: "all", label: "All", count: 12 }, { id: "files", label: "Files", count: 7 }, { id: "people", label: "People", count: 5 }]} />,
  "cmd-result-row": () => <PaletteDemo />,
  "cmd-key-hint-bar": () => <div className="max-w-md rounded-xl border border-border"><CmdKeyHintBar hints={[{ keys: ["↑", "↓"], label: "Navigate" }, { keys: ["Enter"], label: "Run" }, { keys: ["Esc"], label: "Close" }]} /></div>,
  "cmd-skeleton-rows": () => <div className="max-w-sm rounded-xl border border-border"><CmdSkeletonRows count={4} /></div>,
  "cmd-breadcrumb": () => <NestedDemo />,
  "cmd-pin-toggle": () => <PinDemo />,
  "cmd-undo-toast": () => <ToastDemo />,
};
