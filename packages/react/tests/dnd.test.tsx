import "./pointer-polyfill";
import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, fireEvent, act, renderHook, within } from "@testing-library/react";
import * as React from "react";
import { reorder, moveGroupNear, shiftGroup, nearestIndex, moveNode, indentNode, outdentNode, flattenIds, findNode, snapToGrid, clampItem, collides, type TreeNode } from "../src/lib/sortable-core";
import { useSortableList } from "../src/hooks/use-sortable-list";
import { useColumnOrder } from "../src/hooks/use-column-order";
import { DragHandle } from "../src/components/drag-handle";
import { ReorderButtons } from "../src/components/reorder-buttons";
import { DragOverlay, useDragPosition } from "../src/components/drag-overlay";
import { SortableList, type SortableItem } from "../src/components/sortable-list";
import { SortableGrid } from "../src/components/sortable-grid";
import { SortableTree } from "../src/components/sortable-tree";
import { FilePreviewDropzone } from "../src/components/file-preview-dropzone";
import { ColumnOrderControl } from "../src/components/column-order-control";
import { ResizableTable } from "../src/components/resizable-table";
import { SnapGridEditor, type GridItem } from "../src/components/snap-grid-editor";

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });
const id = (s: string) => s;

describe("sortable core", () => {
  it("reorder clamps and keeps the original on no-op", () => {
    expect(reorder([1, 2, 3], 0, 2)).toEqual([2, 3, 1]);
    expect(reorder([1, 2, 3], 2, -5)).toEqual([3, 1, 2]);
    expect(reorder([1, 2, 3], 1, 99)).toEqual([1, 3, 2]);
    expect(reorder([1, 2, 3], 9, 0)).toEqual([1, 2, 3]);
    const a = [1, 2]; expect(reorder(a, 0, 0)).not.toBe(a);
  });
  it("moveGroupNear keeps group order and ignores bad targets", () => {
    const l = ["a", "b", "c", "d", "e"];
    expect(moveGroupNear(l, ["b", "d"], "e", true, id)).toEqual(["a", "c", "e", "b", "d"]);
    expect(moveGroupNear(l, ["b", "d"], "a", false, id)).toEqual(["b", "d", "a", "c", "e"]);
    expect(moveGroupNear(l, ["b", "d"], "b", true, id)).toEqual(l);
    expect(moveGroupNear(l, ["b"], "zzz", true, id)).toEqual(l);
    expect(moveGroupNear(l, [], "a", true, id)).toEqual(l);
  });
  it("shiftGroup stops at edges and keeps gaps", () => {
    const l = ["a", "b", "c", "d", "e"];
    expect(shiftGroup(l, ["b", "d"], -1, id)).toEqual(["b", "a", "d", "c", "e"]);
    expect(shiftGroup(l, ["a", "b"], -1, id)).toEqual(l);
    expect(shiftGroup(l, ["d", "e"], 1, id)).toEqual(l);
    expect(shiftGroup(l, ["b", "c"], 1, id)).toEqual(["a", "d", "b", "c", "e"]);
  });
  it("nearestIndex by axis", () => {
    const boxes = [{ left: 0, top: 0, width: 100, height: 20 }, { left: 0, top: 30, width: 100, height: 20 }, { left: 120, top: 0, width: 100, height: 20 }];
    expect(nearestIndex(boxes, 10, 45, "y")).toBe(1);
    expect(nearestIndex(boxes, 200, 5, "both")).toBe(2);
    expect(nearestIndex(boxes, 130, 100, "x")).toBe(2);
    expect(nearestIndex([], 0, 0)).toBe(-1);
  });
  const tree = (): TreeNode[] => [{ id: "a", label: "A", children: [{ id: "a1", label: "A1" }, { id: "a2", label: "A2" }] }, { id: "b", label: "B" }, { id: "c", label: "C" }];
  it("tree moves among siblings, nested too", () => {
    expect(flattenIds(moveNode(tree(), "b", -1))).toEqual(["b", "a", "a1", "a2", "c"]);
    expect(flattenIds(moveNode(tree(), "a2", -1))).toEqual(["a", "a2", "a1", "b", "c"]);
    expect(moveNode(tree(), "a", -1)).toEqual(tree());
    expect(moveNode(tree(), "c", 1)).toEqual(tree());
  });
  it("indent and outdent", () => {
    const i = indentNode(tree(), "b");
    expect(findNode(i, "a")!.children!.map((n) => n.id)).toEqual(["a1", "a2", "b"]);
    expect(indentNode(tree(), "a")).toEqual(tree());
    const o = outdentNode(tree(), "a1");
    expect(o.map((n) => n.id)).toEqual(["a", "a1", "b", "c"]);
    expect(findNode(o, "a")!.children!.map((n) => n.id)).toEqual(["a2"]);
    const o2 = outdentNode(o, "a2");
    expect(o2.map((n) => n.id)).toEqual(["a", "a2", "a1", "b", "c"].filter((x) => x !== "a1" || true).slice(0, 5));
    expect(findNode(o2, "a")!.children).toBeUndefined();
    expect(outdentNode(tree(), "b")).toEqual(tree());
    expect(findNode(tree(), "zzz")).toBeUndefined();
  });
  it("grid helpers", () => {
    expect(snapToGrid(70, 64)).toBe(1); expect(snapToGrid(30, 64)).toBe(0); expect(snapToGrid(10, 0)).toBe(10);
    expect(clampItem({ id: "x", x: 9, y: -2, w: 5, h: 0 }, 4, 3)).toEqual({ id: "x", x: 0, y: 0, w: 4, h: 1 });
    const a = { id: "a", x: 0, y: 0, w: 2, h: 2 }, b = { id: "b", x: 1, y: 1, w: 2, h: 2 }, c = { id: "c", x: 2, y: 0, w: 1, h: 1 };
    expect(collides(a, b)).toBe(true); expect(collides(a, c)).toBe(false); expect(collides(a, a)).toBe(false);
  });
});

describe("hooks", () => {
  it("useSortableList moves, announces and shifts groups", () => {
    const { result } = renderHook(() => useSortableList([{ id: "a" }, { id: "b" }, { id: "c" }], (x) => x.id));
    act(() => result.current.moveDown("a"));
    expect(result.current.items.map((x) => x.id)).toEqual(["b", "a", "c"]);
    expect(result.current.announcement).toBe("a moved to position 2 of 3");
    act(() => result.current.moveUp("b"));
    expect(result.current.items.map((x) => x.id)).toEqual(["b", "a", "c"]);
    act(() => result.current.move("c", 0));
    expect(result.current.items.map((x) => x.id)).toEqual(["c", "b", "a"]);
    act(() => result.current.shiftMany(["b", "a"], -1));
    expect(result.current.items.map((x) => x.id)).toEqual(["b", "a", "c"]);
    act(() => result.current.moveManyNear(["c"], "b", false));
    expect(result.current.items.map((x) => x.id)).toEqual(["c", "b", "a"]);
  });
  it("useColumnOrder reorders, hides, keeps one visible and resets", () => {
    const { result } = renderHook(() => useColumnOrder([{ id: "a", label: "A" }, { id: "b", label: "B" }, { id: "c", label: "C", visible: false }]));
    expect(result.current.visibleIds).toEqual(["a", "b"]);
    act(() => result.current.move("b", -1));
    expect(result.current.visibleIds).toEqual(["b", "a"]);
    act(() => result.current.setVisible("c", true));
    expect(result.current.visibleIds).toEqual(["b", "a", "c"]);
    act(() => { result.current.setVisible("a", false); result.current.setVisible("b", false); });
    act(() => result.current.setVisible("c", false));
    expect(result.current.visibleIds.length).toBe(1);
    act(() => result.current.reset());
    expect(result.current.visibleIds).toEqual(["a", "b"]);
    act(() => result.current.move("zzz", 1));
  });
});

describe("handle, buttons, overlay", () => {
  it("drag handle has a name and a 44px size", () => {
    const { rerender } = render(<DragHandle itemLabel="Task" />);
    expect(screen.getByRole("button", { name: "Reorder Task" }).className).toContain("size-11");
    rerender(<DragHandle />);
    expect(screen.getByRole("button", { name: "Reorder" })).toBeInTheDocument();
    rerender(<DragHandle aria-label="Grip" />);
    expect(screen.getByRole("button", { name: "Grip" })).toBeInTheDocument();
  });
  it("reorder buttons disable at the edges and show tree buttons only when asked", () => {
    const up = vi.fn(), down = vi.fn(), ind = vi.fn();
    const { rerender } = render(<ReorderButtons itemLabel="Row" onMoveUp={up} onMoveDown={down} canMoveUp={false} />);
    expect(screen.getByRole("button", { name: "Move up Row" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Move down Row" })); expect(down).toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: /Indent/ })).toBeNull();
    rerender(<ReorderButtons itemLabel="Row" onIndent={ind} onOutdent={() => {}} canOutdent={false} />);
    fireEvent.click(screen.getByRole("button", { name: "Indent Row" })); expect(ind).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Outdent Row" })).toBeDisabled();
    expect(screen.getByRole("group", { name: "Move Row" })).toBeInTheDocument();
  });
  it("overlay renders in body only while active and tracks the pointer", () => {
    const { rerender } = render(<DragOverlay active={false} x={0} y={0}>Ghost</DragOverlay>);
    expect(screen.queryByText("Ghost")).toBeNull();
    rerender(<DragOverlay active x={10} y={20} offset={{ x: 5, y: 5 }}>Ghost</DragOverlay>);
    const g = screen.getByText("Ghost");
    expect(g).toHaveAttribute("aria-hidden", "true");
    expect(g.style.transform).toBe("translate3d(15px, 25px, 0)");
    function P() { const p = useDragPosition(true); return <i data-testid="p">{p.x},{p.y}</i>; }
    render(<P />);
    act(() => { window.dispatchEvent(new PointerEvent("pointermove", { clientX: 7, clientY: 9 })); });
    expect(screen.getByTestId("p")).toHaveTextContent("7,9");
  });
});

const mk = (): SortableItem[] => ["One", "Two", "Three", "Four"].map((l) => ({ id: l.toLowerCase(), label: l }));
function Host({ selectable, layout, cols }: { selectable?: boolean; layout?: "grid"; cols?: number }) {
  const [items, setItems] = React.useState(mk());
  const Comp = layout === "grid" ? SortableGrid : SortableList;
  return <Comp items={items} onReorder={setItems} label="Tasks" selectable={selectable} columns={cols} />;
}
const order = () => screen.getAllByRole("listitem").map((li) => li.textContent!.trim().replace(/\s+/g, " "));
const handle = (n: string) => screen.getByRole("button", { name: `Reorder ${n}` });

describe("SortableList", () => {
  it("moves with the buttons and disables edges", () => {
    render(<Host />);
    expect(screen.getByRole("button", { name: "Move up One" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Move down Four" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Move down One" }));
    expect(screen.getAllByRole("listitem").map((l) => l.getAttribute("data-sortable-id"))).toEqual(["two", "one", "three", "four"]);
    expect(screen.getByRole("status")).toHaveTextContent("One moved to position 2 of 4");
  });
  it("keyboard: lift, move, drop; escape restores", () => {
    render(<Host />);
    const ids = () => screen.getAllByRole("listitem").map((l) => l.getAttribute("data-sortable-id"));
    fireEvent.keyDown(handle("One"), { key: "ArrowDown" });
    expect(ids()).toEqual(["one", "two", "three", "four"]);
    fireEvent.keyDown(handle("One"), { key: " " });
    expect(handle("One")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("status")).toHaveTextContent("One picked up, now at position 1 of 4");
    fireEvent.keyDown(handle("One"), { key: "ArrowDown" });
    fireEvent.keyDown(handle("One"), { key: "ArrowDown" });
    expect(ids()).toEqual(["two", "three", "one", "four"]);
    fireEvent.keyDown(handle("One"), { key: "Escape" });
    expect(ids()).toEqual(["one", "two", "three", "four"]);
    expect(screen.getByRole("status")).toHaveTextContent("Move cancelled");
    fireEvent.keyDown(handle("Two"), { key: "Enter" });
    fireEvent.keyDown(handle("Two"), { key: "ArrowUp" });
    fireEvent.keyDown(handle("Two"), { key: "Enter" });
    expect(ids()).toEqual(["two", "one", "three", "four"]);
    expect(screen.getByRole("status")).toHaveTextContent("Two dropped at position 1 of 4");
    expect(handle("Two")).toHaveAttribute("aria-pressed", "false");
  });
  it("pointer drag reorders live using row positions, and pointercancel restores", () => {
    const { container } = render(<Host />);
    const lis = Array.from(container.querySelectorAll<HTMLElement>("[data-sortable-id]"));
    const tops: Record<string, number> = { one: 0, two: 50, three: 100, four: 150 };
    lis.forEach((li) => { li.getBoundingClientRect = () => { const i = Array.from(container.querySelectorAll<HTMLElement>("[data-sortable-id]")).indexOf(li); return { left: 0, top: i * 50, width: 200, height: 40, right: 200, bottom: i * 50 + 40, x: 0, y: i * 50, toJSON() {} }; }; });
    void tops;
    const h = handle("One");
    h.setPointerCapture = vi.fn();
    fireEvent.pointerDown(h, { pointerId: 1, button: 0, clientX: 5, clientY: 5 });
    fireEvent.pointerMove(h, { pointerId: 1, clientX: 5, clientY: 110 });
    expect(Array.from(container.querySelectorAll("[data-sortable-id]")).map((l) => l.getAttribute("data-sortable-id"))).toEqual(["two", "three", "one", "four"]);
    fireEvent.pointerUp(h, { pointerId: 1 });
    expect(screen.getByRole("status")).toHaveTextContent("One dropped at position 3 of 4");
    fireEvent.pointerDown(h, { pointerId: 1, button: 0 });
    fireEvent.pointerMove(h, { pointerId: 1, clientX: 5, clientY: 10 });
    expect(container.querySelector("[data-sortable-id]")!.getAttribute("data-sortable-id")).toBe("one");
    fireEvent.pointerCancel(h, { pointerId: 1 });
    expect(Array.from(container.querySelectorAll("[data-sortable-id]")).map((l) => l.getAttribute("data-sortable-id"))).toEqual(["two", "three", "one", "four"]);
  });
  it("selectable: group moves together by buttons, keys and drag", () => {
    const { container } = render(<Host selectable />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Select Two" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Select Four" }));
    fireEvent.click(screen.getByRole("button", { name: "Move up Four" }));
    expect(Array.from(container.querySelectorAll("[data-sortable-id]")).map((l) => l.getAttribute("data-sortable-id"))).toEqual(["two", "one", "four", "three"]);
    expect(screen.getByRole("status")).toHaveTextContent("2 items moved to position");
    const lis = Array.from(container.querySelectorAll<HTMLElement>("[data-sortable-id]"));
    lis.forEach((li) => { li.getBoundingClientRect = () => { const i = Array.from(container.querySelectorAll<HTMLElement>("[data-sortable-id]")).indexOf(li); return { left: 0, top: i * 50, width: 200, height: 40, right: 200, bottom: 0, x: 0, y: 0, toJSON() {} }; }; });
    const h = handle("Two");
    fireEvent.pointerDown(h, { pointerId: 2, button: 0 });
    fireEvent.pointerMove(h, { pointerId: 2, clientX: 5, clientY: 165 });
    expect(Array.from(container.querySelectorAll("[data-sortable-id]")).map((l) => l.getAttribute("data-sortable-id"))).toEqual(["one", "three", "two", "four"]);
    fireEvent.pointerUp(h, { pointerId: 2 });
  });
  it("hides move buttons when asked and ignores non-primary pointer buttons", () => {
    const onReorder = vi.fn();
    render(<SortableList items={mk()} onReorder={onReorder} label="L" showMoveButtons={false} />);
    expect(screen.queryByRole("button", { name: /Move up/ })).toBeNull();
    fireEvent.pointerDown(handle("One"), { pointerId: 1, button: 2 });
    fireEvent.pointerMove(handle("One"), { pointerId: 1, clientY: 100 });
    expect(onReorder).not.toHaveBeenCalled();
  });
  it("grid uses columns for up and down keys", () => {
    render(<Host layout="grid" cols={2} />);
    const ids = () => screen.getAllByRole("listitem").map((l) => l.getAttribute("data-sortable-id"));
    fireEvent.keyDown(handle("One"), { key: " " });
    fireEvent.keyDown(handle("One"), { key: "ArrowDown" });
    expect(ids()).toEqual(["two", "three", "one", "four"]);
    fireEvent.keyDown(handle("One"), { key: "ArrowRight" });
    expect(ids()).toEqual(["two", "three", "four", "one"]);
    expect(screen.getByRole("list", { name: "Tasks" }).style.gridTemplateColumns).toContain("repeat(2");
    void order;
  });
});

describe("SortableTree", () => {
  function T() {
    const [n, setN] = React.useState<TreeNode[]>([{ id: "a", label: "A", children: [{ id: "a1", label: "A1" }] }, { id: "b", label: "B" }]);
    return <SortableTree nodes={n} onChange={setN} label="Outline" />;
  }
  it("renders tree roles with levels", () => {
    render(<T />);
    expect(screen.getByRole("tree", { name: "Outline" })).toBeInTheDocument();
    const items = screen.getAllByRole("treeitem");
    expect(items.map((i) => i.getAttribute("aria-level"))).toEqual(["1", "2", "1"]);
    expect(document.querySelector("ul[role=group]")).not.toBeNull();
  });
  it("buttons indent, outdent and move", () => {
    render(<T />);
    fireEvent.click(screen.getByRole("button", { name: "Indent B" }));
    expect(screen.getAllByRole("treeitem").map((i) => i.getAttribute("aria-level"))).toEqual(["1", "2", "2"]);
    fireEvent.click(screen.getByRole("button", { name: "Outdent B" }));
    expect(screen.getAllByRole("treeitem").map((i) => i.getAttribute("aria-level"))).toEqual(["1", "2", "1"]);
    expect(screen.getByRole("button", { name: "Outdent A" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Move up B" }));
    expect(screen.getAllByRole("treeitem")[0]).toHaveTextContent(/^B/);
    expect(screen.getByRole("status")).toHaveTextContent("B moved up, row 1 of 3");
  });
  it("handle keys work only while lifted and escape restores", () => {
    render(<T />);
    const b = () => screen.getByRole("button", { name: "Reorder B" });
    fireEvent.keyDown(b(), { key: "ArrowRight" });
    expect(screen.getAllByRole("treeitem").map((i) => i.getAttribute("aria-level"))).toEqual(["1", "2", "1"]);
    fireEvent.keyDown(b(), { key: " " });
    fireEvent.keyDown(b(), { key: "ArrowRight" });
    expect(screen.getAllByRole("treeitem").map((i) => i.getAttribute("aria-level"))).toEqual(["1", "2", "2"]);
    fireEvent.keyDown(b(), { key: "Escape" });
    expect(screen.getAllByRole("treeitem").map((i) => i.getAttribute("aria-level"))).toEqual(["1", "2", "1"]);
    fireEvent.keyDown(b(), { key: " " });
    fireEvent.keyDown(b(), { key: "ArrowUp" });
    expect(screen.getAllByRole("treeitem")[0]).toHaveTextContent(/^B/);
    fireEvent.keyDown(b(), { key: " " });
    expect(screen.getByRole("status")).toHaveTextContent("B dropped");
  });
});

describe("FilePreviewDropzone", () => {
  const png = () => new File(["x"], "pic.png", { type: "image/png" });
  const pdf = () => new File(["hello"], "doc.pdf", { type: "application/pdf" });
  it("adds files, previews images, shows size for others, removes and revokes", () => {
    const create = vi.fn(() => "blob:1"), revoke = vi.fn();
    vi.stubGlobal("URL", Object.assign(URL, { createObjectURL: create, revokeObjectURL: revoke }));
    const onChange = vi.fn();
    const { container } = render(<FilePreviewDropzone onFilesChange={onChange} />);
    const input = container.querySelector("input[type=file]") as HTMLInputElement;
    fireEvent.change(input, { target: { files: [png(), pdf()] } });
    expect(onChange).toHaveBeenCalledTimes(1);
    const list = screen.getByRole("list", { name: "Selected files" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
    expect(list.querySelector("img")).toHaveAttribute("src", "blob:1");
    expect(list).toHaveTextContent("5 B");
    fireEvent.click(screen.getByRole("button", { name: "Remove pic.png" }));
    expect(screen.queryByText("pic.png")).toBeNull();
    expect(revoke).toHaveBeenCalledWith("blob:1");
  });
  it("rejects by type and size, and single mode keeps one file", () => {
    const { container } = render(<FilePreviewDropzone accept="image/*,.pdf" maxSize={3} multiple={false} />);
    const input = container.querySelector("input[type=file]") as HTMLInputElement;
    fireEvent.change(input, { target: { files: [new File(["x"], "a.txt", { type: "text/plain" }), new File(["xxxxxxxx"], "big.png", { type: "image/png" }), pdf(), png()] } });
    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("a.txt: type not accepted");
    expect(alert).toHaveTextContent("big.png: larger than 3 B");
    expect(screen.getAllByRole("listitem").length).toBeGreaterThanOrEqual(1);
    expect(within(screen.getByRole("list", { name: "Selected files" })).getAllByRole("listitem")).toHaveLength(1);
  });
  it("drop adds files and toggles the over state", () => {
    const { container } = render(<FilePreviewDropzone accept=".pdf" />);
    const zone = container.querySelector("input")!.parentElement!;
    fireEvent.dragOver(zone); expect(zone).toHaveAttribute("data-over", "true");
    fireEvent.dragLeave(zone); expect(zone).not.toHaveAttribute("data-over");
    fireEvent.drop(zone, { dataTransfer: { files: [pdf()] } });
    expect(screen.getByText("doc.pdf")).toBeInTheDocument();
  });
  it("controlled files", () => {
    const onChange = vi.fn();
    render(<FilePreviewDropzone files={[pdf()]} onFilesChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Remove doc.pdf" }));
    expect(onChange).toHaveBeenCalledWith([]);
    expect(screen.getByText("doc.pdf")).toBeInTheDocument();
  });
});

describe("ColumnOrderControl", () => {
  function C() {
    const c = useColumnOrder([{ id: "a", label: "Name" }, { id: "b", label: "Email" }]);
    return <><ColumnOrderControl columns={c.columns} onMove={c.move} onToggle={c.setVisible} /><i data-testid="v">{c.visibleIds.join(",")}</i></>;
  }
  it("moves, hides and protects the last visible column", () => {
    render(<C />);
    fireEvent.click(screen.getByRole("button", { name: "Move down Name" }));
    expect(screen.getByTestId("v")).toHaveTextContent("b,a");
    fireEvent.click(screen.getByRole("checkbox", { name: "Name" }));
    expect(screen.getByTestId("v")).toHaveTextContent("b");
    expect(screen.getByRole("checkbox", { name: "Email" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Move up Email" })).toBeDisabled();
  });
});

describe("ResizableTable", () => {
  const cols = [{ id: "n", header: "Name", label: "Name", width: 100, minWidth: 80, maxWidth: 200, cell: (r: { n: string }) => r.n }, { id: "e", header: "Email", cell: (r: { n: string }) => `${r.n}@x` }];
  const rows = [{ n: "ann" }];
  it("renders a table with widths and a named separator per column", () => {
    const { container } = render(<ResizableTable columns={cols} rows={rows} getRowId={(r) => r.n} caption="People" />);
    expect(screen.getByRole("table", { name: "People" })).toBeInTheDocument();
    const sep = screen.getByRole("separator", { name: "Resize Name column" });
    expect(sep).toHaveAttribute("aria-valuenow", "100");
    expect(sep).toHaveAttribute("aria-valuemax", "200");
    expect(screen.getByRole("separator", { name: "Resize e column" })).toHaveAttribute("aria-valuenow", "160");
    expect(container.querySelectorAll("col")).toHaveLength(2);
    expect(sep.className).toContain("-inset-x-[22px]");
  });
  it("keyboard resizes within min and max, Home and End", () => {
    const onW = vi.fn();
    render(<ResizableTable columns={cols} rows={rows} getRowId={(r) => r.n} onWidthsChange={onW} />);
    const sep = screen.getByRole("separator", { name: "Resize Name column" });
    fireEvent.keyDown(sep, { key: "ArrowRight" }); expect(sep).toHaveAttribute("aria-valuenow", "110");
    fireEvent.keyDown(sep, { key: "ArrowRight", shiftKey: true }); expect(sep).toHaveAttribute("aria-valuenow", "150");
    fireEvent.keyDown(sep, { key: "End" }); expect(sep).toHaveAttribute("aria-valuenow", "200");
    fireEvent.keyDown(sep, { key: "ArrowRight" }); expect(sep).toHaveAttribute("aria-valuenow", "200");
    fireEvent.keyDown(sep, { key: "Home" }); expect(sep).toHaveAttribute("aria-valuenow", "80");
    fireEvent.keyDown(sep, { key: "ArrowLeft" }); expect(sep).toHaveAttribute("aria-valuenow", "80");
    expect(onW).toHaveBeenLastCalledWith({ n: 80 });
  });
  it("pointer drag changes width from the start width", () => {
    render(<ResizableTable columns={cols} rows={rows} getRowId={(r) => r.n} />);
    const sep = screen.getByRole("separator", { name: "Resize Name column" });
    fireEvent.pointerMove(sep, { pointerId: 1, clientX: 500 });
    expect(sep).toHaveAttribute("aria-valuenow", "100");
    fireEvent.pointerDown(sep, { pointerId: 1, clientX: 100 });
    fireEvent.pointerMove(sep, { pointerId: 1, clientX: 140 });
    expect(sep).toHaveAttribute("aria-valuenow", "140");
    fireEvent.pointerMove(sep, { pointerId: 1, clientX: 900 });
    expect(sep).toHaveAttribute("aria-valuenow", "200");
    fireEvent.pointerUp(sep, { pointerId: 1 });
    fireEvent.pointerMove(sep, { pointerId: 1, clientX: 0 });
    expect(sep).toHaveAttribute("aria-valuenow", "200");
  });
  it("controlled widths win", () => {
    render(<ResizableTable columns={cols} rows={rows} getRowId={(r) => r.n} widths={{ n: 120 }} />);
    const sep = screen.getByRole("separator", { name: "Resize Name column" });
    fireEvent.keyDown(sep, { key: "ArrowRight" });
    expect(sep).toHaveAttribute("aria-valuenow", "120");
  });
});

describe("SnapGridEditor", () => {
  const items = (): GridItem[] => [{ id: "a", label: "Chart", x: 0, y: 0, w: 2, h: 1 }, { id: "b", label: "Stats", x: 2, y: 0, w: 1, h: 1 }];
  function G({ overlap }: { overlap?: boolean }) {
    const [it, setIt] = React.useState(items());
    return <SnapGridEditor items={it} onChange={setIt} cols={4} rows={3} cellSize={50} label="Dashboard" allowOverlap={overlap} />;
  }
  const el = (n: string) => screen.getByRole("button", { name: new RegExp(`^${n},`) });
  it("describes position and moves with arrows inside the grid", () => {
    render(<G />);
    expect(el("Chart")).toHaveAttribute("aria-label", expect.stringContaining("column 1, row 1, 2 by 1"));
    fireEvent.keyDown(el("Chart"), { key: "ArrowLeft" });
    expect(el("Chart").style.left).toBe("2px");
    fireEvent.keyDown(el("Chart"), { key: "ArrowDown" });
    expect(el("Chart").style.top).toBe("52px");
    expect(screen.getByRole("status")).toHaveTextContent("Chart: column 1, row 2, 2 by 1");
  });
  it("refuses overlaps unless allowed", () => {
    const { unmount } = render(<G />);
    fireEvent.keyDown(el("Chart"), { key: "ArrowRight" });
    expect(el("Chart").style.left).toBe("2px");
    unmount();
    render(<G overlap />);
    fireEvent.keyDown(el("Chart"), { key: "ArrowRight" });
    expect(el("Chart").style.left).toBe("52px");
  });
  it("shift plus arrows resizes and clamps to the grid", () => {
    render(<G overlap />);
    fireEvent.keyDown(el("Stats"), { key: "ArrowRight", shiftKey: true });
    expect(el("Stats").style.width).toBe("96px");
    fireEvent.keyDown(el("Stats"), { key: "ArrowRight", shiftKey: true });
    expect(el("Stats").style.width).toBe("96px");
    fireEvent.keyDown(el("Stats"), { key: "ArrowDown", shiftKey: true });
    expect(el("Stats").style.height).toBe("96px");
    fireEvent.keyDown(el("Stats"), { key: "x" });
  });
  it("drag snaps to cells and stops at obstacles", () => {
    render(<G />);
    const a = el("Chart");
    fireEvent.pointerMove(a, { pointerId: 1, clientX: 500, clientY: 500 });
    expect(a.style.left).toBe("2px");
    fireEvent.pointerDown(a, { pointerId: 1, clientX: 10, clientY: 10 });
    fireEvent.pointerMove(a, { pointerId: 1, clientX: 10, clientY: 65 });
    expect(a.style.top).toBe("52px");
    fireEvent.pointerMove(a, { pointerId: 1, clientX: 60, clientY: 65 });
    expect(a.style.left).toBe("52px");
    fireEvent.pointerMove(a, { pointerId: 1, clientX: 60, clientY: 5 });
    expect(a.style.top).toBe("52px");
    expect(a.style.left).toBe("52px");
    fireEvent.pointerUp(a, { pointerId: 1 });
  });
});
