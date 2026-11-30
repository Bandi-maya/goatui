"use client";

import * as React from "react";
import type { ReactElement } from "react";
import { ColumnOrderControl, DragHandle, DragOverlay, FilePreviewDropzone, ReorderButtons, ResizableTable, SnapGridEditor, SortableGrid, SortableList, SortableTree, useColumnOrder, useDragPosition, useSortableList, type GridItem, type SortableItem, type TreeNode } from "@goatui/react";

const Frame = ({ children }: { children: React.ReactNode }) => <div className="max-w-md space-y-3 rounded-xl border border-border bg-background p-5 text-sm">{children}</div>;
const names = ["Write brief", "Review copy", "Ship build", "Send notes"];
const mk = (): SortableItem[] => names.map((l, i) => ({ id: `t${i}`, label: l }));

function UseList() {
  const list = useSortableList(mk(), (t) => t.id, (t) => t.label);
  return (
    <Frame>
      <ul className="space-y-1">{list.items.map((t, i) => (
        <li key={t.id} className="flex items-center justify-between gap-2 rounded-lg border border-border px-3"><span>{t.label}</span><ReorderButtons itemLabel={t.label} onMoveUp={() => list.moveUp(t.id)} onMoveDown={() => list.moveDown(t.id)} canMoveUp={i > 0} canMoveDown={i < list.items.length - 1} /></li>
      ))}</ul>
      <p role="status" className="text-xs text-muted-foreground">{list.announcement}</p>
    </Frame>
  );
}
function List() { const [i, set] = React.useState(mk()); return <Frame><SortableList label="Tasks" items={i} onReorder={set} selectable /></Frame>; }
function Grid() { const [i, set] = React.useState(mk()); return <Frame><SortableGrid label="Cards" items={i} onReorder={set} columns={2} /></Frame>; }
function Handle() { return <Frame><div className="flex items-center gap-2 rounded-lg border border-border px-2"><DragHandle itemLabel="Write brief" /><span>Write brief</span></div></Frame>; }
function Drop() { const [f, set] = React.useState<File[]>([]); return <Frame><FilePreviewDropzone files={f} onFilesChange={set} accept="image/*,.pdf" maxSize={5 * 1024 * 1024} /></Frame>; }
function Overlay() {
  const [on, setOn] = React.useState(false);
  const p = useDragPosition(on);
  return <Frame><button className="inline-flex min-h-11 items-center rounded-lg border border-border bg-card px-4" onClick={() => setOn((v) => !v)} aria-pressed={on}>{on ? "Stop" : "Follow pointer"}</button><DragOverlay active={on} x={p.x} y={p.y}><div className="rounded-lg border border-border bg-card px-3 py-2 shadow-lg">Write brief</div></DragOverlay></Frame>;
}
function Buttons() { const [n, setN] = React.useState(1); return <Frame><div className="flex items-center gap-3"><span>Row {n} of 3</span><ReorderButtons itemLabel="row" canMoveUp={n > 1} canMoveDown={n < 3} onMoveUp={() => setN(n - 1)} onMoveDown={() => setN(n + 1)} /></div></Frame>; }
function Tree() {
  const [n, set] = React.useState<React.ComponentProps<typeof SortableTree>["nodes"]>([{ id: "a", label: "Intro", children: [{ id: "a1", label: "Goals" }] }, { id: "b", label: "Plan" }, { id: "c", label: "Notes" }]);
  return <Frame><SortableTree label="Outline" nodes={n} onChange={set} /></Frame>;
}
function Cols() {
  const c = useColumnOrder([{ id: "name", label: "Name" }, { id: "role", label: "Role" }, { id: "city", label: "City", visible: false }]);
  return <Frame><ColumnOrderControl columns={c.columns} onMove={c.move} onToggle={c.setVisible} /><p className="text-xs text-muted-foreground">Shown: {c.visibleIds.join(", ")}</p></Frame>;
}
type Row = { id: string; name: string; role: string };
const rows: Row[] = [{ id: "1", name: "Ann", role: "Design" }, { id: "2", name: "Ravi", role: "Eng" }];
function Table() {
  return <div className="max-w-xl overflow-x-auto rounded-xl border border-border bg-background p-3 text-sm"><ResizableTable<Row> caption="People" rows={rows} getRowId={(r) => r.id} columns={[{ id: "name", header: "Name", label: "Name", width: 140, minWidth: 80, maxWidth: 300, cell: (r) => r.name }, { id: "role", header: "Role", label: "Role", width: 140, minWidth: 80, maxWidth: 300, cell: (r) => r.role }]} /></div>;
}
function Snap() {
  const [i, set] = React.useState<GridItem[]>([{ id: "a", label: "Chart", x: 0, y: 0, w: 2, h: 2 }, { id: "b", label: "Stats", x: 2, y: 0, w: 1, h: 1 }]);
  return <Frame><SnapGridEditor label="Dashboard" cols={4} rows={3} cellSize={56} items={i} onChange={set} /></Frame>;
}

export const DND_DEMOS: Record<string, () => ReactElement> = {
  "use-sortable-list": () => <UseList />,
  "sortable-list": () => <List />,
  "sortable-grid": () => <Grid />,
  "drag-handle": () => <Handle />,
  "file-preview-dropzone": () => <Drop />,
  "drag-overlay": () => <Overlay />,
  "reorder-buttons": () => <Buttons />,
  "sortable-tree": () => <Tree />,
  "column-order-control": () => <Cols />,
  "resizable-table": () => <Table />,
  "snap-grid-editor": () => <Snap />,
};
