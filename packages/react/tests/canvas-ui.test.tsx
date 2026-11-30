import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ToolRail, InkStylePicker, CanvasNote, HandleFrame, ZoomBar, CanvasMinimap, LayerListRow, CommentPin, CursorFlag, BoardTemplateTile, ExportFrameMenu, GridSnapToggle } from "../src";

if (typeof window.PointerEvent === "undefined") {
  class PE extends MouseEvent { pointerId: number; pointerType: string; constructor(t: string, i: PointerEventInit = {}) { super(t, i); this.pointerId = i.pointerId ?? 1; this.pointerType = i.pointerType ?? "mouse"; } }
  (window as any).PointerEvent = PE;
}

describe("whiteboard and canvas UI", () => {
  it("ToolRail moves with arrows and selects by shortcut letter", () => {
    const fn = vi.fn();
    render(<ToolRail onValueChange={fn} />);
    const sel = screen.getByRole("button", { name: "Select (V)" });
    expect(sel).toHaveAttribute("aria-pressed", "true");
    fireEvent.keyDown(sel, { key: "ArrowDown" });
    expect(fn).toHaveBeenLastCalledWith("hand");
    fireEvent.keyDown(screen.getByRole("button", { name: "Hand (H)" }), { key: "p" });
    expect(fn).toHaveBeenLastCalledWith("pen");
    fireEvent.keyDown(screen.getByRole("button", { name: "Pen (P)" }), { key: "ArrowUp" });
    fireEvent.keyDown(screen.getByRole("button", { name: "Hand (H)" }), { key: "ArrowUp" });
    expect(fn).toHaveBeenLastCalledWith("select");
    fireEvent.keyDown(screen.getByRole("button", { name: "Select (V)" }), { key: "ArrowUp" });
    expect(fn).toHaveBeenLastCalledWith("eraser");
  });
  it("InkStylePicker updates color and width", () => {
    const fn = vi.fn();
    render(<InkStylePicker onValueChange={fn} />);
    fireEvent.click(screen.getByRole("radio", { name: "Red" }));
    expect(fn).toHaveBeenLastCalledWith({ color: "#ef4444", width: 4 });
    fireEvent.click(screen.getByRole("radio", { name: "14 pixels" }));
    expect(fn).toHaveBeenLastCalledWith({ color: "#ef4444", width: 14 });
    expect(screen.getByText("Red, 14px")).toBeInTheDocument();
  });
  it("CanvasNote edits in place and saves on Escape", () => {
    const fn = vi.fn();
    render(<CanvasNote defaultValue="Idea" author="Asha" votes={3} onValueChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Edit note: Idea" }));
    const t = screen.getByRole("textbox", { name: "Note text" });
    fireEvent.change(t, { target: { value: "Better idea" } });
    expect(fn).toHaveBeenLastCalledWith("Better idea");
    fireEvent.keyDown(t, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Edit note: Better idea" })).toBeInTheDocument();
    expect(screen.getByLabelText("3 votes")).toBeInTheDocument();
  });
  it("HandleFrame resizes with Shift+arrows, clamps, and drags a handle", () => {
    const fn = vi.fn();
    const { container } = render(<HandleFrame defaultSize={{ width: 100, height: 60 }} minSize={50} maxSize={120} onSizeChange={fn} />);
    const g = screen.getByRole("group");
    fireEvent.keyDown(g, { key: "ArrowRight" });
    expect(fn).not.toHaveBeenCalled();
    fireEvent.keyDown(g, { key: "ArrowRight", shiftKey: true });
    expect(fn).toHaveBeenLastCalledWith({ width: 108, height: 60 });
    fireEvent.keyDown(g, { key: "ArrowRight", shiftKey: true });
    fireEvent.keyDown(g, { key: "ArrowRight", shiftKey: true });
    expect(fn).toHaveBeenLastCalledWith({ width: 120, height: 60 });
    const se = container.querySelector('[data-handle="se"]')!;
    fireEvent.pointerDown(se, { clientX: 0, clientY: 0, pointerId: 1 });
    fireEvent.pointerMove(se, { clientX: -30, clientY: -40, pointerId: 1 });
    expect(fn).toHaveBeenLastCalledWith({ width: 90, height: 50 });
    fireEvent.pointerUp(se);
    fireEvent.pointerMove(se, { clientX: -90, clientY: -90 });
    expect(fn).toHaveBeenLastCalledWith({ width: 90, height: 50 });
  });
  it("ZoomBar steps, clamps and resets", () => {
    const fn = vi.fn();
    render(<ZoomBar defaultValue={375} onValueChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(fn).toHaveBeenLastCalledWith(400);
    expect(screen.getByRole("button", { name: "Zoom in" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: /Reset to 100/ }));
    expect(screen.getByText("100%")).toBeInTheDocument();
  });
  it("CanvasMinimap centers on press and pans with keys, clamped", () => {
    const fn = vi.fn();
    render(<CanvasMinimap world={{ width: 1000, height: 500 }} viewport={{ x: 0, y: 0, width: 200, height: 100 }} mapWidth={100} onViewportChange={fn} items={[{ id: "a", x: 10, y: 10, width: 50, height: 50 }]} />);
    const m = screen.getByRole("group");
    fireEvent.pointerDown(m, { clientX: 50, clientY: 25, pointerId: 1 });
    expect(fn).toHaveBeenLastCalledWith({ x: 400, y: 200 });
    fireEvent.keyDown(m, { key: "ArrowLeft" });
    expect(fn).toHaveBeenLastCalledWith({ x: 0, y: 0 });
    fireEvent.keyDown(m, { key: "ArrowDown" });
    expect(fn).toHaveBeenLastCalledWith({ x: 0, y: 50 });
  });
  it("LayerListRow toggles, selects and renames", () => {
    const sel = vi.fn(), vis = vi.fn(), lock = vi.fn(), ren = vi.fn();
    render(<LayerListRow name="Header" onSelectLayer={sel} onVisibleChange={vis} onLockedChange={lock} onRename={ren} />);
    fireEvent.click(screen.getByRole("button", { name: "Header" }));
    expect(sel).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Hide Header" }));
    expect(vis).toHaveBeenCalledWith(false);
    fireEvent.click(screen.getByRole("button", { name: "Lock Header" }));
    expect(lock).toHaveBeenCalledWith(true);
    fireEvent.keyDown(screen.getByRole("button", { name: "Header" }), { key: "F2" });
    const input = screen.getByRole("textbox", { name: "Layer name" });
    fireEvent.change(input, { target: { value: " Title " } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(ren).toHaveBeenCalledWith("Title");
  });
  it("LayerListRow rename Escape cancels", () => {
    const ren = vi.fn();
    render(<LayerListRow name="A" onRename={ren} />);
    fireEvent.doubleClick(screen.getByRole("button", { name: "A" }));
    const input = screen.getByRole("textbox", { name: "Layer name" });
    fireEvent.change(input, { target: { value: "B" } });
    fireEvent.keyDown(input, { key: "Escape" });
    expect(ren).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "A" })).toBeInTheDocument();
  });
  it("CommentPin opens, replies, resolves and closes", () => {
    const rep = vi.fn(), res = vi.fn();
    render(<div><CommentPin comments={[{ id: "1", author: "Asha", text: "Move this" }]} onReply={rep} onResolvedChange={res} /><button>outside</button></div>);
    const pin = screen.getByRole("button", { name: "1 comment" });
    fireEvent.click(pin);
    expect(screen.getByText("Move this")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Reply"), { target: { value: " Done " } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(rep).toHaveBeenCalledWith("Done");
    fireEvent.click(screen.getByRole("button", { name: "Resolve" }));
    expect(res).toHaveBeenCalledWith(true);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(pin);
    fireEvent.pointerDown(screen.getByText("outside"));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("CursorFlag names the person and activity", () => {
    render(<CursorFlag name="Mei" activity="typing" />);
    expect(screen.getByRole("img", { name: "Mei, typing is here" })).toBeInTheDocument();
  });
  it("BoardTemplateTile reports its chosen state", () => {
    const fn = vi.fn();
    render(<BoardTemplateTile name="Retro" layout="columns" selected onChoose={fn} />);
    const b = screen.getByRole("button", { name: /Retro/ });
    expect(b).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(b);
    expect(fn).toHaveBeenCalled();
  });
  it("ExportFrameMenu sends the chosen options and closes", () => {
    const fn = vi.fn();
    render(<ExportFrameMenu onExport={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Export" }));
    fireEvent.click(screen.getByRole("radio", { name: "SVG" }));
    fireEvent.click(screen.getByRole("radio", { name: "Whole board" }));
    fireEvent.click(screen.getByRole("radio", { name: "2x" }));
    fireEvent.click(screen.getByRole("button", { name: "Export SVG" }));
    expect(fn).toHaveBeenCalledWith({ format: "SVG", scope: "Whole board", scale: 2 });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("GridSnapToggle disables sizes when snap is off", () => {
    const fn = vi.fn();
    render(<GridSnapToggle onValueChange={fn} />);
    fireEvent.click(screen.getByRole("radio", { name: "32px" }));
    expect(fn).toHaveBeenLastCalledWith({ snap: true, size: 32 });
    fireEvent.click(screen.getByRole("switch", { name: "Snap to grid" }));
    expect(fn).toHaveBeenLastCalledWith({ snap: false, size: 32 });
    expect(screen.getByRole("radio", { name: "8px" })).toBeDisabled();
  });
});
