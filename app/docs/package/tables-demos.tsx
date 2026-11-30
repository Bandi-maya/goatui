"use client";

import * as React from "react";
import { Button, ColumnVisibilityMenu, ExpandRowsTable, ExportMenu, FilterRow, GroupedRowsTable, InlineCellEditor, MultiSortHeader, StickyColumnTable, TableBulkBar, TablePager, TableStateCard, VirtualRowList } from "@goatui/react";

type Row = { id: string; name: string; region: string; qty: number; status: string };
const ROWS: Row[] = [
  { id: "r1", name: "Atlas lamp", region: "Europe", qty: 14, status: "Active" },
  { id: "r2", name: "Birch shelf", region: "Europe", qty: 3, status: "Low" },
  { id: "r3", name: "Cedar desk", region: "Asia", qty: 22, status: "Active" },
  { id: "r4", name: "Dune chair", region: "Asia", qty: 0, status: "Out" },
  { id: "r5", name: "Elm stool", region: "Americas", qty: 9, status: "Active" },
];
const BASIC = [
  { id: "name", header: "Name" },
  { id: "region", header: "Region" },
  { id: "qty", header: "Qty", align: "end" as const },
  { id: "status", header: "Status" },
];
const cell = "px-3 py-2 text-sm";

function StickyDemo() {
  const cols = [
    { id: "name", header: "Name", sticky: true, width: 130 },
    { id: "region", header: "Region", width: 140 },
    { id: "qty", header: "Qty", width: 140, align: "end" as const },
    { id: "status", header: "Status", width: 160 },
    { id: "sku", header: "SKU", width: 160, cell: (r: Row) => "SKU-" + r.id.toUpperCase() },
  ];
  return <StickyColumnTable className="max-w-md" caption="Stock" columns={cols} rows={ROWS} rowKey={(r) => r.id} />;
}
function ExpandDemo() {
  return <ExpandRowsTable className="max-w-xl" columns={BASIC} rows={ROWS} rowKey={(r) => r.id} rowLabel={(r) => r.name} defaultExpanded={["r2"]} renderDetail={(r) => <p className="text-sm text-muted-foreground">{r.name} ships from the {r.region} warehouse. {r.qty} in stock.</p>} />;
}
function ColumnVisibilityDemo() {
  const [hidden, setHidden] = React.useState<string[]>(["region"]);
  const opts = [{ id: "name", label: "Name", locked: true }, { id: "region", label: "Region" }, { id: "qty", label: "Qty" }, { id: "status", label: "Status" }];
  const shown = BASIC.filter((c) => !hidden.includes(c.id));
  return (
    <div className="max-w-md space-y-2">
      <div className="flex justify-end"><ColumnVisibilityMenu columns={opts} hiddenIds={hidden} onHiddenIdsChange={setHidden} /></div>
      <table className="w-full border border-border text-left"><thead className="bg-muted"><tr>{shown.map((c) => <th key={c.id} className={cell + " text-xs text-muted-foreground"}>{c.header}</th>)}</tr></thead>
        <tbody>{ROWS.slice(0, 3).map((r) => <tr key={r.id} className="border-t border-border">{shown.map((c) => <td key={c.id} className={cell}>{String(r[c.id as keyof Row])}</td>)}</tr>)}</tbody></table>
    </div>
  );
}
function InlineEditDemo() {
  const [name, setName] = React.useState("Atlas lamp");
  const [qty, setQty] = React.useState("14");
  return (
    <div className="grid max-w-xs gap-2 rounded-lg border border-border bg-card p-3">
      <InlineCellEditor label="Name" value={name} defaultEditing actions onCommit={setName} validate={(v) => (v.trim() ? undefined : "Name is required")} />
      <InlineCellEditor label="Quantity" type="number" value={qty} onCommit={setQty} validate={(v) => (Number(v) >= 0 ? undefined : "Must be 0 or more")} />
      <InlineCellEditor label="Note" value="" onCommit={() => {}} />
    </div>
  );
}
function GroupedDemo() {
  const regions = ["Europe", "Asia", "Americas"];
  const groups = regions.map((g) => { const rows = ROWS.filter((r) => r.region === g); return { id: g, label: g, rows, summary: rows.reduce((a, r) => a + r.qty, 0) + " units" }; });
  return <GroupedRowsTable className="max-w-xl" columns={BASIC} groups={groups} rowKey={(r) => r.id} defaultCollapsed={["Asia"]} />;
}
function PagerDemo() {
  const [page, setPage] = React.useState(2);
  const [size, setSize] = React.useState(25);
  return <TablePager className="max-w-xl" page={page} pageSize={size} total={240} onPageChange={setPage} pageSizes={[10, 25, 50]} onPageSizeChange={setSize} />;
}
function VirtualDemo() {
  const items = React.useMemo(() => Array.from({ length: 10000 }, (_, i) => ({ id: i, name: "Item " + (i + 1) })), []);
  return <div className="max-w-sm space-y-1"><VirtualRowList items={items} rowHeight={36} height={216} rowKey={(r) => r.id} label="10,000 items" renderRow={(r) => <><span className="w-16 text-muted-foreground">{r.id + 1}</span><span>{r.name}</span></>} /><p className="text-xs text-muted-foreground">10,000 rows, about 12 in the page.</p></div>;
}
function MultiSortDemo() {
  const [sort, setSort] = React.useState<Array<{ id: string; dir: "asc" | "desc" }>>([{ id: "region", dir: "asc" }, { id: "qty", dir: "desc" }]);
  const cols = [{ id: "name", label: "Name", sortable: true }, { id: "region", label: "Region", sortable: true }, { id: "qty", label: "Qty", sortable: true, align: "end" as const }];
  const sorted = [...ROWS].sort((a, b) => { for (const s of sort) { const x = a[s.id as keyof Row], y = b[s.id as keyof Row]; const d = x < y ? -1 : x > y ? 1 : 0; if (d) return s.dir === "asc" ? d : -d; } return 0; });
  return (
    <div className="max-w-md space-y-1">
      <table className="w-full border border-border text-left"><MultiSortHeader columns={cols} sort={sort} onSortChange={setSort} />
        <tbody>{sorted.map((r) => <tr key={r.id} className="border-t border-border"><td className={cell}>{r.name}</td><td className={cell}>{r.region}</td><td className={cell + " text-right"}>{r.qty}</td></tr>)}</tbody></table>
      <p className="text-xs text-muted-foreground">Shift-click to add a sort key.</p>
    </div>
  );
}
function FilterDemo() {
  const [f, setF] = React.useState<Record<string, string>>({ region: "Asia" });
  const rows = ROWS.filter((r) => (!f.name || r.name.toLowerCase().includes(f.name.toLowerCase())) && (!f.region || r.region === f.region));
  return (
    <table className="w-full max-w-lg border border-border text-left">
      <thead className="bg-muted"><tr>{["Name", "Region", "Qty"].map((h) => <th key={h} className={cell + " text-xs text-muted-foreground"}>{h}</th>)}</tr>
        <FilterRow columns={[{ id: "name", label: "Name" }, { id: "region", label: "Region", type: "select", options: ["Europe", "Asia", "Americas"].map((v) => ({ value: v, label: v })) }, { id: "qty", label: "Qty", none: true }]} values={f} onValuesChange={setF} /></thead>
      <tbody>{rows.map((r) => <tr key={r.id} className="border-t border-border"><td className={cell}>{r.name}</td><td className={cell}>{r.region}</td><td className={cell}>{r.qty}</td></tr>)}</tbody>
    </table>
  );
}

export const TABLES_DEMOS: Record<string, () => React.ReactElement> = {
  "sticky-column-table": () => <StickyDemo />,
  "expand-rows-table": () => <ExpandDemo />,
  "column-visibility-menu": () => <div className="h-72"><ColumnVisibilityDemo /></div>,
  "inline-cell-editor": () => <InlineEditDemo />,
  "grouped-rows-table": () => <GroupedDemo />,
  "table-bulk-bar": () => <TableBulkBar className="max-w-xl" selectedCount={3} totalCount={40} onSelectAll={() => {}} onClear={() => {}} actions={[{ id: "a", label: "Archive" }, { id: "e", label: "Export" }, { id: "d", label: "Delete", destructive: true }]} />,
  "table-pager": () => <PagerDemo />,
  "virtual-row-list": () => <VirtualDemo />,
  "multi-sort-header": () => <MultiSortDemo />,
  "filter-row": () => <FilterDemo />,
  "table-state-card": () => <div className="grid max-w-3xl gap-4 sm:grid-cols-3"><TableStateCard kind="empty" action={<Button size="sm">Add row</Button>} /><TableStateCard kind="filtered" action={<Button size="sm" variant="outline">Clear filters</Button>} /><TableStateCard kind="error" onRetry={() => {}} /></div>,
  "export-menu": () => <div className="h-40"><ExportMenu onExport={() => new Promise((r) => setTimeout(r, 1200))} formats={[{ id: "csv", label: "CSV", hint: ".csv" }, { id: "json", label: "JSON", hint: ".json" }, { id: "xlsx", label: "Excel", hint: "soon", disabled: true }]} /></div>,
};
