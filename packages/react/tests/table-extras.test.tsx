import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { StickyColumnTable } from "../src/components/sticky-column-table";
import { ExpandRowsTable } from "../src/components/expand-rows-table";
import { ColumnVisibilityMenu } from "../src/components/column-visibility-menu";
import { InlineCellEditor } from "../src/components/inline-cell-editor";
import { GroupedRowsTable } from "../src/components/grouped-rows-table";
import { TableBulkBar } from "../src/components/table-bulk-bar";
import { TablePager } from "../src/components/table-pager";
import { VirtualRowList } from "../src/components/virtual-row-list";
import { MultiSortHeader } from "../src/components/multi-sort-header";
import { FilterRow } from "../src/components/filter-row";
import { TableStateCard } from "../src/components/table-state-card";
import { ExportMenu } from "../src/components/export-menu";

type R = { id: string; name: string; qty: number };
const rows: R[] = [{ id: "a", name: "Alpha", qty: 1 }, { id: "b", name: "Beta", qty: 2 }];
const cols = [{ id: "name", header: "Name" }, { id: "qty", header: "Qty" }];
const ptr = (el: Element | Document, type: string) => el.dispatchEvent(new Event(type, { bubbles: true }));

describe("StickyColumnTable", () => {
  it("pins sticky columns with cumulative offsets and merges className", () => {
    const { container } = render(
      <StickyColumnTable className="x" caption="Items" rowKey={(r: R) => r.id} rows={rows}
        columns={[{ id: "name", header: "Name", sticky: true, width: 100 }, { id: "qty", header: "Qty", sticky: true, width: 60 }, { id: "z", header: "Z", cell: () => "z" }]} />
    );
    expect(container.firstElementChild).toHaveClass("x");
    const ths = container.querySelectorAll("thead th");
    expect((ths[0] as HTMLElement).style.left).toBe("0px");
    expect((ths[1] as HTMLElement).style.left).toBe("100px");
    expect((ths[2] as HTMLElement).style.position).toBe("");
    expect(screen.getByText("Alpha")).toBeInTheDocument();
  });
});

describe("StickyColumnTable scroll hint", () => {
  it("shows the edge fade only while more content is to the right", () => {
    const { container } = render(<StickyColumnTable rowKey={(r: R) => r.id} rows={rows} columns={cols} />);
    const sc = screen.getByRole("region");
    const fade = container.querySelector("[data-fade]")!;
    Object.defineProperty(sc, "clientWidth", { configurable: true, value: 100 });
    Object.defineProperty(sc, "scrollWidth", { configurable: true, value: 300 });
    fireEvent.scroll(sc);
    expect(fade).toHaveAttribute("data-visible", "true");
    sc.scrollLeft = 200;
    fireEvent.scroll(sc);
    expect(fade).toHaveAttribute("data-visible", "false");
  });
});

describe("InlineCellEditor actions", () => {
  it("starts editing with Save and Cancel buttons", () => {
    const commit = vi.fn(); const cancel = vi.fn();
    render(<InlineCellEditor value="Hi" defaultEditing actions onCommit={commit} onCancel={cancel} />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Yo" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(commit).toHaveBeenCalledWith("Yo");
    expect(screen.queryByRole("textbox")).toBeNull();
  });
  it("cancels from the button", () => {
    const cancel = vi.fn();
    render(<InlineCellEditor value="Hi" defaultEditing actions onCommit={() => {}} onCancel={cancel} />);
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(cancel).toHaveBeenCalled();
  });
});

describe("ExpandRowsTable", () => {
  it("toggles detail rows, supports single mode and controlled callbacks", () => {
    const on = vi.fn();
    render(<ExpandRowsTable columns={cols} rows={rows} rowKey={(r) => r.id} rowLabel={(r) => r.name} renderDetail={(r) => <p>Detail {r.name}</p>} single onExpandedChange={on} />);
    const a = screen.getByRole("button", { name: "Expand Alpha" });
    expect(a).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(a);
    expect(screen.getByText("Detail Alpha")).toBeInTheDocument();
    expect(on).toHaveBeenLastCalledWith(["a"]);
    fireEvent.click(screen.getByRole("button", { name: "Expand Beta" }));
    expect(screen.queryByText("Detail Alpha")).toBeNull();
    expect(screen.getByText("Detail Beta")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Collapse Beta" }));
    expect(screen.queryByText("Detail Beta")).toBeNull();
  });
  it("honours defaultExpanded", () => {
    render(<ExpandRowsTable columns={cols} rows={rows} rowKey={(r) => r.id} defaultExpanded={["b"]} renderDetail={(r) => <p>Detail {r.name}</p>} />);
    expect(screen.getByText("Detail Beta")).toBeInTheDocument();
  });
});

describe("ColumnVisibilityMenu", () => {
  const options = [{ id: "a", label: "Alpha", locked: true }, { id: "b", label: "Beta" }, { id: "c", label: "Gamma" }];
  it("opens, toggles, resets and closes on Escape and outside press", () => {
    const on = vi.fn();
    render(<ColumnVisibilityMenu columns={options} onHiddenIdsChange={on} />);
    const btn = screen.getByRole("button", { name: /Columns/ });
    fireEvent.click(btn);
    expect(screen.getByRole("checkbox", { name: "Alpha" })).toBeDisabled();
    fireEvent.click(screen.getByRole("checkbox", { name: "Beta" }));
    expect(on).toHaveBeenLastCalledWith(["b"]);
    expect(screen.getByRole("checkbox", { name: "Beta" })).not.toBeChecked();
    fireEvent.click(screen.getByRole("button", { name: "Show all" }));
    expect(on).toHaveBeenLastCalledWith([]);
    fireEvent.keyDown(screen.getByRole("checkbox", { name: "Beta" }), { key: "Escape" });
    expect(screen.queryByRole("checkbox", { name: "Beta" })).toBeNull();
    fireEvent.click(btn);
    act(() => { ptr(document.body, "pointerdown"); });
    expect(screen.queryByRole("checkbox", { name: "Beta" })).toBeNull();
  });
});

describe("InlineCellEditor", () => {
  it("edits on double click, commits on Enter, cancels on Escape", () => {
    const commit = vi.fn(); const cancel = vi.fn();
    render(<InlineCellEditor value="Hi" label="Name" onCommit={commit} onCancel={cancel} />);
    fireEvent.doubleClick(screen.getByRole("button", { name: "Edit Name" }));
    const input = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "Yo" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(commit).toHaveBeenCalledWith("Yo");
    fireEvent.keyDown(screen.getByRole("button", { name: "Edit Name" }), { key: "F2" });
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Escape" });
    expect(cancel).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Edit Name" })).toBeInTheDocument();
  });
  it("blocks invalid values with an alert", () => {
    const commit = vi.fn();
    render(<InlineCellEditor value="Hi" onCommit={commit} validate={(v) => (v ? undefined : "Required")} />);
    fireEvent.keyDown(screen.getByRole("button"), { key: "Enter" });
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "" } });
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter" });
    expect(commit).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("Required");
  });
  it("shows the empty label and ignores edits when disabled", () => {
    render(<InlineCellEditor value="" disabled onCommit={() => {}} />);
    fireEvent.doubleClick(screen.getByText("Empty"));
    expect(screen.queryByRole("textbox")).toBeNull();
  });
});

describe("GroupedRowsTable", () => {
  it("collapses a group from its header and reports it", () => {
    const on = vi.fn();
    render(<GroupedRowsTable columns={cols} rowKey={(r: R) => r.id} onCollapsedChange={on}
      groups={[{ id: "g1", label: "Group one", rows: [rows[0]], summary: "Total 1" }, { id: "g2", label: "Group two", rows: [rows[1]] }]} />);
    const head = screen.getByRole("button", { name: /Group one/ });
    expect(head).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(head);
    expect(on).toHaveBeenLastCalledWith(["g1"]);
    expect(screen.queryByText("Alpha")).toBeNull();
    expect(screen.getByText("Beta")).toBeInTheDocument();
  });
});

describe("TableBulkBar", () => {
  it("hides at zero, shows count, actions, select all and clear", () => {
    const sel = vi.fn(); const all = vi.fn(); const clear = vi.fn();
    const { container, rerender } = render(<TableBulkBar selectedCount={0} actions={[]} />);
    expect(container.firstChild).toBeNull();
    rerender(<TableBulkBar className="x" selectedCount={3} totalCount={10} onSelectAll={all} onClear={clear} actions={[{ id: "del", label: "Delete", destructive: true, onSelect: sel }]} />);
    expect(screen.getByRole("toolbar")).toHaveClass("x");
    expect(screen.getByRole("status")).toHaveTextContent("3 selected");
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    fireEvent.click(screen.getByRole("button", { name: "Select all 10" }));
    fireEvent.click(screen.getByRole("button", { name: "Clear selection" }));
    expect(sel).toHaveBeenCalled(); expect(all).toHaveBeenCalled(); expect(clear).toHaveBeenCalled();
  });
});

describe("TablePager", () => {
  it("shows the range, disables edges and navigates", () => {
    const on = vi.fn();
    const { rerender } = render(<TablePager page={1} pageSize={10} total={25} onPageChange={on} />);
    expect(screen.getByRole("status")).toHaveTextContent("1-10 of 25");
    expect(screen.getByRole("button", { name: "Previous page" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(on).toHaveBeenLastCalledWith(2);
    fireEvent.click(screen.getByRole("button", { name: "Last page" }));
    expect(on).toHaveBeenLastCalledWith(3);
    rerender(<TablePager page={3} pageSize={10} total={25} onPageChange={on} />);
    expect(screen.getByRole("status")).toHaveTextContent("21-25 of 25");
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();
  });
  it("changes page size and returns to page 1, and handles empty", () => {
    const size = vi.fn(); const page = vi.fn();
    const { rerender } = render(<TablePager page={2} pageSize={10} total={25} pageSizes={[10, 25]} onPageSizeChange={size} onPageChange={page} />);
    fireEvent.change(screen.getByLabelText("Rows per page"), { target: { value: "25" } });
    expect(size).toHaveBeenCalledWith(25);
    expect(page).toHaveBeenLastCalledWith(1);
    rerender(<TablePager page={1} pageSize={10} total={0} onPageChange={page} />);
    expect(screen.getByRole("status")).toHaveTextContent("0-0 of 0");
  });
});

describe("VirtualRowList", () => {
  it("renders only the window and moves it on scroll", () => {
    const items = Array.from({ length: 1000 }, (_, i) => `Row ${i}`);
    render(<VirtualRowList items={items} rowHeight={20} height={100} overscan={1} renderRow={(s) => s} className="x" />);
    const table = screen.getByRole("table");
    expect(table).toHaveClass("x");
    expect(table).toHaveAttribute("aria-rowcount", "1000");
    expect(screen.getAllByRole("row").length).toBeLessThan(10);
    expect(screen.getByText("Row 0")).toBeInTheDocument();
    expect(screen.queryByText("Row 500")).toBeNull();
    table.scrollTop = 10000;
    fireEvent.scroll(table);
    expect(screen.getByText("Row 500")).toBeInTheDocument();
    expect(screen.queryByText("Row 0")).toBeNull();
    expect(screen.getByText("Row 500").closest("[role=row]")).toHaveAttribute("aria-rowindex", "501");
  });
});

describe("MultiSortHeader", () => {
  const c = [{ id: "n", label: "Name", sortable: true }, { id: "q", label: "Qty", sortable: true }, { id: "x", label: "Notes" }];
  const wrap = (el: React.ReactElement) => render(<table>{el}</table>);
  it("cycles asc, desc, off on plain click", () => {
    const on = vi.fn();
    const { rerender } = wrap(<MultiSortHeader columns={c} sort={[]} onSortChange={on} />);
    expect(screen.getByRole("columnheader", { name: /Name/ })).toHaveAttribute("aria-sort", "none");
    expect(screen.getByRole("columnheader", { name: "Notes" })).not.toHaveAttribute("aria-sort");
    fireEvent.click(screen.getByRole("button", { name: /Name/ }));
    expect(on).toHaveBeenLastCalledWith([{ id: "n", dir: "asc" }]);
    rerender(<table><MultiSortHeader columns={c} sort={[{ id: "n", dir: "asc" }]} onSortChange={on} /></table>);
    expect(screen.getByRole("columnheader", { name: /Name/ })).toHaveAttribute("aria-sort", "ascending");
    fireEvent.click(screen.getByRole("button", { name: /Name/ }));
    expect(on).toHaveBeenLastCalledWith([{ id: "n", dir: "desc" }]);
    rerender(<table><MultiSortHeader columns={c} sort={[{ id: "n", dir: "desc" }]} onSortChange={on} /></table>);
    fireEvent.click(screen.getByRole("button", { name: /Name/ }));
    expect(on).toHaveBeenLastCalledWith([]);
  });
  it("adds keys on shift-click, shows priority badges and caps at maxSorts", () => {
    const on = vi.fn();
    const { container, rerender } = wrap(<MultiSortHeader columns={c} sort={[{ id: "n", dir: "asc" }]} onSortChange={on} />);
    fireEvent.click(screen.getByRole("button", { name: /Qty/ }), { shiftKey: true });
    expect(on).toHaveBeenLastCalledWith([{ id: "n", dir: "asc" }, { id: "q", dir: "asc" }]);
    rerender(<table><MultiSortHeader columns={c} sort={[{ id: "n", dir: "asc" }, { id: "q", dir: "desc" }]} onSortChange={on} /></table>);
    const badges = container.querySelectorAll("[data-badge]");
    expect([...badges].map((b) => b.textContent)).toEqual(["1", "2"]);
    fireEvent.click(screen.getByRole("button", { name: /Qty/ }), { shiftKey: true });
    expect(on).toHaveBeenLastCalledWith([{ id: "n", dir: "asc" }]);
    rerender(<table><MultiSortHeader maxSorts={1} columns={c} sort={[{ id: "n", dir: "asc" }]} onSortChange={on} /></table>);
    fireEvent.click(screen.getByRole("button", { name: /Qty/ }), { shiftKey: true });
    expect(on).toHaveBeenLastCalledWith([{ id: "n", dir: "asc" }]);
  });
});

describe("FilterRow", () => {
  const c = [{ id: "n", label: "Name" }, { id: "s", label: "Status", type: "select" as const, options: [{ value: "on", label: "On" }] }, { id: "x", label: "Skip", none: true }];
  const wrap = (el: React.ReactElement) => render(<table><thead>{el}</thead></table>);
  it("reports text and select values and drops empty ones", () => {
    const on = vi.fn();
    wrap(<FilterRow columns={c} onValuesChange={on} className="x" />);
    fireEvent.change(screen.getByLabelText("Filter Name"), { target: { value: "al" } });
    expect(on).toHaveBeenLastCalledWith({ n: "al" });
    fireEvent.change(screen.getByLabelText("Filter Status"), { target: { value: "on" } });
    expect(on).toHaveBeenLastCalledWith({ n: "al", s: "on" });
    fireEvent.change(screen.getByLabelText("Filter Name"), { target: { value: "" } });
    expect(on).toHaveBeenLastCalledWith({ s: "on" });
    expect(screen.getAllByRole("cell")[2]).toBeEmptyDOMElement();
  });
  it("debounces typing", () => {
    vi.useFakeTimers();
    const on = vi.fn();
    wrap(<FilterRow columns={c} debounce={200} onValuesChange={on} />);
    const input = screen.getByLabelText("Filter Name") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "b" } });
    expect(input.value).toBe("b");
    expect(on).not.toHaveBeenCalled();
    act(() => { vi.advanceTimersByTime(250); });
    expect(on).toHaveBeenCalledWith({ n: "b" });
    vi.useRealTimers();
  });
});

describe("TableStateCard", () => {
  it("uses status for empty and filtered, alert for error with retry", () => {
    const retry = vi.fn();
    const { rerender } = render(<TableStateCard kind="empty" action={<button>Add row</button>} className="x" />);
    expect(screen.getByRole("status")).toHaveClass("x");
    expect(screen.getByText("Nothing here yet")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add row" })).toBeInTheDocument();
    rerender(<TableStateCard kind="filtered" />);
    expect(screen.getByText("No matching rows")).toBeInTheDocument();
    rerender(<TableStateCard kind="error" title="Oops" onRetry={retry} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Oops");
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(retry).toHaveBeenCalled();
  });
});

describe("ExportMenu", () => {
  const formats = [{ id: "csv", label: "CSV" }, { id: "json", label: "JSON", hint: ".json" }, { id: "xls", label: "Excel", disabled: true }];
  it("opens, runs the chosen format and closes", async () => {
    const on = vi.fn();
    render(<ExportMenu formats={formats} onExport={on} />);
    const btn = screen.getByRole("button", { name: /Export/ });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(btn);
    expect(screen.getAllByRole("menuitem")).toHaveLength(3);
    expect(screen.getByRole("menuitem", { name: "Excel" })).toBeDisabled();
    await act(async () => { fireEvent.click(screen.getByRole("menuitem", { name: /JSON/ })); });
    expect(on).toHaveBeenCalledWith("json");
    expect(screen.queryByRole("menu")).toBeNull();
  });
  it("shows a busy state during an async export and closes on Escape", async () => {
    let done: () => void = () => {};
    const on = vi.fn(() => new Promise<void>((r) => { done = r; }));
    render(<ExportMenu formats={formats} onExport={on} />);
    fireEvent.click(screen.getByRole("button", { name: /Export/ }));
    fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Export/ }));
    await act(async () => { fireEvent.click(screen.getByRole("menuitem", { name: "CSV" })); });
    const busy = screen.getByRole("button", { name: /Exporting/ });
    expect(busy).toBeDisabled();
    expect(busy).toHaveAttribute("aria-busy", "true");
    await act(async () => { done(); });
    expect(screen.getByRole("button", { name: /Export/ })).not.toBeDisabled();
  });
});
