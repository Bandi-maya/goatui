import type { ComponentDoc, PropRow } from "./components-data";

const cls: PropRow = { name: "className", type: "string", default: "-", description: "Merged last, so overrides win." };

export const TABLES_DOCS: ComponentDoc[] = [
  {
    slug: "sticky-column-table",
    name: "StickyColumnTable",
    description: "Table that pins its first columns while the rest scrolls sideways, with an optional sticky header and fixed height.",
    usage: `import { StickyColumnTable } from "@goatui/react";

<StickyColumnTable rowKey={(r) => r.id} rows={rows} columns={[{ id: "name", header: "Name", sticky: true, width: 140 }, { id: "qty", header: "Qty" }]} />`,
    propsTitle: "StickyColumnTable",
    props: [
      { name: "columns", type: "StickyColumn<T>[]", default: "-", description: "Columns with id, header, cell, width, sticky and align. Sticky columns go first." },
      { name: "rows", type: "T[]", default: "-", description: "Row data." },
      { name: "rowKey", type: "(row, index) => string", default: "-", description: "Stable key." },
      { name: "height", type: "number", default: "-", description: "Max height in px. Adds vertical scroll and a sticky header." },
      { name: "caption", type: "string", default: "-", description: "Hidden caption for assistive tech. A fade on the right edge shows when more columns are off screen." },
      cls,
    ],
  },
  {
    slug: "expand-rows-table",
    name: "ExpandRowsTable",
    description: "Table where each row has a toggle that opens a detail row below it. One at a time or many.",
    usage: `import { ExpandRowsTable } from "@goatui/react";

<ExpandRowsTable rows={rows} columns={columns} rowKey={(r) => r.id} renderDetail={(r) => <p>{r.notes}</p>} />`,
    propsTitle: "ExpandRowsTable",
    props: [
      { name: "columns", type: "ExpandColumn<T>[]", default: "-", description: "Columns." },
      { name: "rows", type: "T[]", default: "-", description: "Row data." },
      { name: "rowKey", type: "(row) => string", default: "-", description: "Stable key." },
      { name: "renderDetail", type: "(row) => ReactNode", default: "-", description: "Detail content." },
      { name: "expanded / defaultExpanded", type: "string[]", default: "[]", description: "Controlled or initial open row keys." },
      { name: "onExpandedChange", type: "(ids: string[]) => void", default: "-", description: "Called on toggle." },
      { name: "single", type: "boolean", default: "false", description: "Only one row open." },
      { name: "rowLabel", type: "(row) => string", default: "-", description: "Name used in the toggle label." },
      cls,
    ],
  },
  {
    slug: "column-visibility-menu",
    name: "ColumnVisibilityMenu",
    description: "Button that opens a checklist of table columns. Locked columns stay on, at least one stays visible.",
    usage: `import { ColumnVisibilityMenu } from "@goatui/react";

<ColumnVisibilityMenu columns={[{ id: "name", label: "Name", locked: true }, { id: "qty", label: "Qty" }]} onHiddenIdsChange={setHidden} />`,
    propsTitle: "ColumnVisibilityMenu",
    props: [
      { name: "columns", type: "ColumnOption[]", default: "-", description: "Options with id, label and locked." },
      { name: "hiddenIds / defaultHiddenIds", type: "string[]", default: "[]", description: "Controlled or initial hidden ids." },
      { name: "onHiddenIdsChange", type: "(ids: string[]) => void", default: "-", description: "Called on change." },
      { name: "label / resetLabel", type: "string", default: "\"Columns\" / \"Show all\"", description: "Button texts." },
      { name: "align", type: "\"start\" | \"end\"", default: "\"end\"", description: "Which edge the panel lines up with." },
      cls,
    ],
  },
  {
    slug: "inline-cell-editor",
    name: "InlineCellEditor",
    description: "A cell that reads as text and turns into an input on double click, Enter or F2. Enter or blur saves, Escape cancels.",
    usage: `import { InlineCellEditor } from "@goatui/react";

<InlineCellEditor value={name} label="Name" onCommit={setName} />`,
    propsTitle: "InlineCellEditor",
    props: [
      { name: "value", type: "string", default: "-", description: "Current text." },
      { name: "onCommit", type: "(value: string) => void", default: "-", description: "Called with the new text." },
      { name: "onCancel", type: "() => void", default: "-", description: "Called when editing is cancelled." },
      { name: "validate", type: "(value: string) => string | undefined", default: "-", description: "Return a message to block the save." },
      { name: "type", type: "\"text\" | \"number\"", default: "\"text\"", description: "Input type." },
      { name: "label", type: "string", default: "\"Cell\"", description: "Used in the edit button name." },
      { name: "placeholder / emptyLabel", type: "string", default: "- / \"Empty\"", description: "Texts for the input and an empty value." },
      { name: "disabled", type: "boolean", default: "false", description: "Read only." },
      { name: "defaultEditing", type: "boolean", default: "false", description: "Start in edit mode." },
      { name: "actions", type: "boolean", default: "false", description: "Show Save and Cancel buttons while editing." },
      { name: "saveLabel / cancelLabel", type: "string", default: "\"Save\" / \"Cancel\"", description: "Button texts." },
      cls,
    ],
  },
  {
    slug: "grouped-rows-table",
    name: "GroupedRowsTable",
    description: "Table with collapsible group header rows that show a label, row count and optional summary.",
    usage: `import { GroupedRowsTable } from "@goatui/react";

<GroupedRowsTable columns={columns} rowKey={(r) => r.id} groups={[{ id: "eu", label: "Europe", rows: europe }]} />`,
    propsTitle: "GroupedRowsTable",
    props: [
      { name: "columns", type: "GroupColumn<T>[]", default: "-", description: "Columns." },
      { name: "groups", type: "RowGroup<T>[]", default: "-", description: "Groups with id, label, rows and summary." },
      { name: "rowKey", type: "(row) => string", default: "-", description: "Stable key." },
      { name: "collapsed / defaultCollapsed", type: "string[]", default: "[]", description: "Controlled or initial collapsed ids." },
      { name: "onCollapsedChange", type: "(ids: string[]) => void", default: "-", description: "Called on toggle." },
      cls,
    ],
  },
  {
    slug: "table-bulk-bar",
    name: "TableBulkBar",
    description: "Bar for actions on selected rows, with the count, Select all and Clear. Hidden when nothing is selected.",
    usage: `import { TableBulkBar } from "@goatui/react";

<TableBulkBar selectedCount={3} totalCount={40} actions={[{ id: "del", label: "Delete", destructive: true }]} onClear={clear} />`,
    propsTitle: "TableBulkBar",
    props: [
      { name: "selectedCount", type: "number", default: "-", description: "Rows selected. 0 hides the bar." },
      { name: "totalCount", type: "number", default: "-", description: "Rows overall. Enables Select all." },
      { name: "actions", type: "BulkAction[]", default: "-", description: "Buttons with id, label, destructive, disabled, onSelect." },
      { name: "onSelectAll / onClear", type: "() => void", default: "-", description: "Handlers." },
      { name: "countText", type: "(n: number) => string", default: "n selected", description: "Count text." },
      cls,
    ],
  },
  {
    slug: "table-pager",
    name: "TablePager",
    description: "Footer for paged tables: range text, optional rows per page, and first, previous, next, last buttons.",
    usage: `import { TablePager } from "@goatui/react";

<TablePager page={page} pageSize={25} total={240} onPageChange={setPage} pageSizes={[10, 25, 50]} onPageSizeChange={setSize} />`,
    propsTitle: "TablePager",
    props: [
      { name: "page", type: "number", default: "-", description: "Current page, from 1." },
      { name: "pageSize", type: "number", default: "-", description: "Rows per page." },
      { name: "total", type: "number", default: "-", description: "Rows overall." },
      { name: "onPageChange", type: "(page: number) => void", default: "-", description: "Called on navigation." },
      { name: "pageSizes", type: "number[]", default: "-", description: "Choices for the size select." },
      { name: "onPageSizeChange", type: "(size: number) => void", default: "-", description: "Called on a size change. The pager also goes to page 1." },
      cls,
    ],
  },
  {
    slug: "virtual-row-list",
    name: "VirtualRowList",
    description: "Windowed list for very long tables. Only visible rows are in the DOM, with overscan and row index for screen readers.",
    usage: `import { VirtualRowList } from "@goatui/react";

<VirtualRowList items={items} rowHeight={36} height={288} renderRow={(item) => item.name} />`,
    propsTitle: "VirtualRowList",
    props: [
      { name: "items", type: "T[]", default: "-", description: "All rows." },
      { name: "rowHeight", type: "number", default: "-", description: "Fixed row height in px." },
      { name: "height", type: "number", default: "-", description: "Viewport height in px." },
      { name: "renderRow", type: "(item, index) => ReactNode", default: "-", description: "Row content." },
      { name: "overscan", type: "number", default: "4", description: "Extra rows each side." },
      { name: "rowKey", type: "(item, index) => string | number", default: "index", description: "Stable key." },
      { name: "label", type: "string", default: "\"Rows\"", description: "Accessible name." },
      cls,
    ],
  },
  {
    slug: "multi-sort-header",
    name: "MultiSortHeader",
    description: "Table head with sortable columns. Click cycles asc, desc, off. Shift-click adds a key and a badge shows its order.",
    usage: `import { MultiSortHeader } from "@goatui/react";

<table><MultiSortHeader columns={[{ id: "name", label: "Name", sortable: true }]} sort={sort} onSortChange={setSort} /></table>`,
    propsTitle: "MultiSortHeader",
    props: [
      { name: "columns", type: "SortHeaderColumn[]", default: "-", description: "Columns with id, label, sortable, align." },
      { name: "sort", type: "SortState[]", default: "-", description: "Active keys, first has priority." },
      { name: "onSortChange", type: "(sort: SortState[]) => void", default: "-", description: "Called with the next keys." },
      { name: "maxSorts", type: "number", default: "3", description: "Most keys at once." },
      cls,
    ],
  },
  {
    slug: "filter-row",
    name: "FilterRow",
    description: "A table row of per-column text and select filters. Sits in the thead under the header row.",
    usage: `import { FilterRow } from "@goatui/react";

<thead><FilterRow columns={[{ id: "name", label: "Name" }]} onValuesChange={setFilters} /></thead>`,
    propsTitle: "FilterRow",
    props: [
      { name: "columns", type: "FilterColumn[]", default: "-", description: "Columns with id, label, type, options, placeholder, none." },
      { name: "values / defaultValues", type: "Record<string, string>", default: "{}", description: "Controlled or initial values." },
      { name: "onValuesChange", type: "(values) => void", default: "-", description: "Called with non-empty values." },
      { name: "debounce", type: "number", default: "0", description: "Wait in ms after typing." },
      cls,
    ],
  },
  {
    slug: "table-state-card",
    name: "TableStateCard",
    description: "Empty, no-results and error states for a table body, with an action and a retry button.",
    usage: `import { TableStateCard } from "@goatui/react";

<TableStateCard kind="error" onRetry={reload} />`,
    propsTitle: "TableStateCard",
    props: [
      { name: "kind", type: "\"empty\" | \"filtered\" | \"error\"", default: "-", description: "Which state. Error uses role alert." },
      { name: "title / description", type: "ReactNode", default: "by kind", description: "Override the copy." },
      { name: "action", type: "ReactNode", default: "-", description: "Primary action." },
      { name: "onRetry / retryLabel", type: "() => void / string", default: "- / \"Retry\"", description: "Retry for errors." },
      { name: "icon", type: "ReactNode", default: "by kind", description: "Icon." },
      cls,
    ],
  },
  {
    slug: "export-menu",
    name: "ExportMenu",
    description: "Export button with a format menu. Async exports show a busy state and block a second run.",
    usage: `import { ExportMenu } from "@goatui/react";

<ExportMenu formats={[{ id: "csv", label: "CSV" }, { id: "json", label: "JSON" }]} onExport={(id) => download(id)} />`,
    propsTitle: "ExportMenu",
    props: [
      { name: "formats", type: "ExportFormat[]", default: "-", description: "Formats with id, label, hint, disabled." },
      { name: "onExport", type: "(id: string) => void | Promise<void>", default: "-", description: "Called on choice." },
      { name: "label / busyLabel", type: "string", default: "\"Export\" / \"Exporting\"", description: "Button texts." },
      { name: "align", type: "\"start\" | \"end\"", default: "\"end\"", description: "Menu edge." },
      cls,
    ],
  },
];
