import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ImageCropFrame, AspectRatioPicker, AdjustmentSlidersPanel, FilterStrip, LayersPanel, ClipScrubber, BrushSizePicker, CanvasToolbar, ColorSwatchPicker, DEFAULT_SWATCHES, CanvasRuler, ZoomControl, EditHistoryList, moveRect, resizeRect, formatTimecode } from "../src/creative";

describe("crop math", () => {
  it("moves inside bounds", () => {
    expect(moveRect({ x: 10, y: 10, w: 50, h: 50 }, 100, -100)).toEqual({ x: 50, y: 0, w: 50, h: 50 });
  });
  it("resizes with min, bounds and locked ratio", () => {
    expect(resizeRect({ x: 0, y: 0, w: 50, h: 50 }, -100, -100, { min: 5 })).toMatchObject({ w: 5, h: 5 });
    expect(resizeRect({ x: 80, y: 0, w: 10, h: 10 }, 50, 50)).toMatchObject({ w: 20, h: 60 });
    const r = resizeRect({ x: 0, y: 0, w: 20, h: 20 }, 20, 0, { ratio: 2, containerRatio: 1 });
    expect(r.w).toBe(40);
    expect(r.h).toBe(20);
  });
  it("formats timecodes", () => {
    expect(formatTimecode(83.5, true)).toBe("1:23.5");
    expect(formatTimecode(83.5)).toBe("1:24");
    expect(formatTimecode(-3)).toBe("0:00");
  });
});

describe("ImageCropFrame", () => {
  it("moves with arrows, resizes with shift+arrows, reports changes", async () => {
    const fn = vi.fn();
    const ref = createRef<HTMLDivElement>();
    render(<ImageCropFrame ref={ref} defaultValue={{ x: 10, y: 10, w: 50, h: 50 }} onValueChange={fn}><div style={{ width: 200, height: 100 }} /></ImageCropFrame>);
    const f = screen.getByRole("group", { name: /Crop area, 50 by 50/ });
    f.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(fn).toHaveBeenLastCalledWith({ x: 11, y: 10, w: 50, h: 50 });
    await userEvent.keyboard("{Shift>}{ArrowRight}{/Shift}");
    expect(fn).toHaveBeenLastCalledWith({ x: 11, y: 10, w: 51, h: 50 });
    expect(ref.current).not.toBeNull();
  });
  it("is controlled", () => {
    render(<ImageCropFrame value={{ x: 0, y: 0, w: 30, h: 40 }}><div /></ImageCropFrame>);
    expect(screen.getByRole("group", { name: /30 by 40/ })).toHaveStyle({ width: "30%", height: "40%" });
  });
});

describe("AspectRatioPicker, FilterStrip, BrushSizePicker, ColorSwatchPicker", () => {
  it("aspect picker selects and arrow keys select", async () => {
    const fn = vi.fn();
    render(<AspectRatioPicker onValueChange={fn} />);
    expect(screen.getByRole("radio", { name: "Free" })).toBeChecked();
    screen.getByRole("radio", { name: "Free" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(fn).toHaveBeenLastCalledWith("1:1", expect.objectContaining({ ratio: 1 }));
    expect(screen.getByRole("radio", { name: "1:1" })).toBeChecked();
    await userEvent.keyboard("{End}");
    expect(screen.getByRole("radio", { name: "9:16" })).toBeChecked();
  });
  it("filter strip applies css filter to thumbnails and selects", async () => {
    const fn = vi.fn();
    const { container } = render(<FilterStrip previewSrc="/p.jpg" filters={[{ id: "none", name: "None" }, { id: "bw", name: "Mono", css: "grayscale(1)" }]} onValueChange={fn} />);
    await userEvent.click(screen.getByRole("radio", { name: "Mono" }));
    expect(fn).toHaveBeenCalledWith("bw");
    expect(container.querySelectorAll("img")[1]).toHaveStyle({ filter: "grayscale(1)" });
  });
  it("brush size shows value and selects", async () => {
    const fn = vi.fn();
    render(<BrushSizePicker onValueChange={fn} />);
    await userEvent.click(screen.getByRole("radio", { name: "16 pixels" }));
    expect(fn).toHaveBeenCalledWith(16);
    expect(screen.getByText("16px")).toBeInTheDocument();
  });
  it("swatches: no purple by default, select, case-insensitive controlled value", async () => {
    expect(DEFAULT_SWATCHES.map((s) => s.name.toLowerCase()).join(" ")).not.toMatch(/purple|violet|magenta|lavender|indigo|plum/);
    const fn = vi.fn();
    const { rerender } = render(<ColorSwatchPicker onValueChange={fn} />);
    await userEvent.click(screen.getByRole("radio", { name: "Teal" }));
    expect(fn).toHaveBeenCalledWith("#0d9488", expect.objectContaining({ name: "Teal" }));
    rerender(<ColorSwatchPicker value="#D92D20" />);
    expect(screen.getByRole("radio", { name: "Red" })).toBeChecked();
  });
});

describe("AdjustmentSlidersPanel", () => {
  const adj = [{ id: "exp", label: "Exposure" }, { id: "con", label: "Contrast", min: 0, max: 200, defaultValue: 100 }];
  it("changes, resets one and all, disables reset when pristine", async () => {
    const fn = vi.fn();
    const { rerender } = render(<AdjustmentSlidersPanel adjustments={adj} values={{}} onValueChange={fn} />);
    expect(screen.getByRole("button", { name: "Reset all" })).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Exposure"), { target: { value: "30" } });
    expect(fn).toHaveBeenCalledWith("exp", 30);
    rerender(<AdjustmentSlidersPanel adjustments={adj} values={{ exp: 30, con: 120 }} onValueChange={fn} />);
    await userEvent.click(screen.getByRole("button", { name: "Reset Exposure" }));
    expect(fn).toHaveBeenLastCalledWith("exp", 0);
    await userEvent.click(screen.getByRole("button", { name: "Reset all" }));
    expect(fn).toHaveBeenCalledWith("con", 100);
  });
});

describe("LayersPanel", () => {
  const layers = [{ id: "a", name: "Text" }, { id: "b", name: "Photo", visible: false, locked: true }];
  it("selects, toggles, reorders with edge disabling, shows empty", async () => {
    const sel = vi.fn(), vis = vi.fn(), lock = vi.fn(), mv = vi.fn();
    const { rerender } = render(<LayersPanel layers={layers} selectedId="a" onSelect={sel} onToggleVisible={vis} onToggleLocked={lock} onMove={mv} />);
    expect(screen.getAllByRole("listitem")[0]).toHaveAttribute("aria-current", "true");
    await userEvent.click(screen.getByRole("button", { name: "Photo" }));
    expect(sel).toHaveBeenCalledWith("b");
    await userEvent.click(screen.getByRole("button", { name: "Show Photo" }));
    expect(vis).toHaveBeenCalledWith("b", true);
    await userEvent.click(screen.getByRole("button", { name: "Unlock Photo" }));
    expect(lock).toHaveBeenCalledWith("b", false);
    expect(screen.getByRole("button", { name: "Move Text up" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Move Photo down" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Move Text down" }));
    expect(mv).toHaveBeenCalledWith("a", "down");
    rerender(<LayersPanel layers={[]} />);
    expect(screen.getByText("No layers yet.")).toBeInTheDocument();
  });
});

describe("ClipScrubber", () => {
  it("scrubs, jumps to markers, labels time", async () => {
    const fn = vi.fn();
    render(<ClipScrubber duration={60} defaultValue={5} onValueChange={fn} markers={[{ time: 30, label: "Intro end" }]} />);
    expect(screen.getByRole("slider", { name: "Playhead" })).toHaveAttribute("aria-valuetext", "0:05.0 of 1:00");
    fireEvent.change(screen.getByRole("slider"), { target: { value: "12" } });
    expect(fn).toHaveBeenLastCalledWith(12);
    await userEvent.click(screen.getByRole("button", { name: /Jump to Intro end/ }));
    expect(fn).toHaveBeenLastCalledWith(30);
  });
  it("survives zero duration", () => {
    render(<ClipScrubber duration={0} markers={[{ time: 5, label: "x" }]} />);
    expect(screen.getByText("0:00.0")).toBeInTheDocument();
    expect(screen.getByText("0:00")).toBeInTheDocument();
  });
});

describe("CanvasToolbar", () => {
  const tools = [{ id: "move", label: "Move", icon: "↖", shortcut: "V" }, { id: "brush", label: "Brush", icon: "✎", shortcut: "B" }, { id: "erase", label: "Eraser", icon: "⌫", disabled: true }];
  it("presses a tool, arrows move focus only, skips disabled", async () => {
    const fn = vi.fn();
    render(<CanvasToolbar tools={tools} onValueChange={fn} />);
    expect(screen.getByRole("button", { name: "Move" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Move" })).toHaveAttribute("aria-keyshortcuts", "V");
    screen.getByRole("button", { name: "Move" }).focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("button", { name: "Brush" })).toHaveFocus();
    expect(fn).not.toHaveBeenCalled();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("button", { name: "Move" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    expect(fn).toHaveBeenCalledWith("brush");
  });
});

describe("CanvasRuler", () => {
  it("adds guides from click position and removes them", async () => {
    const add = vi.fn(), rm = vi.fn();
    const { container } = render(<CanvasRuler length={500} guides={[100]} onAddGuide={add} onRemoveGuide={rm} />);
    await userEvent.click(screen.getByRole("button", { name: /Guide at 100/ }));
    expect(rm).toHaveBeenCalledWith(100);
    expect(add).not.toHaveBeenCalled();
    fireEvent.click(container.firstChild as Element, { clientX: 0, clientY: 0 });
    expect(add).toHaveBeenCalledWith(0);
  });
  it("hides guides outside the visible range and renders major labels", () => {
    const { container } = render(<CanvasRuler orientation="vertical" length={300} offset={100} guides={[50, 150]} step={100} />);
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(container.querySelectorAll("text").length).toBeGreaterThan(0);
  });
});

describe("ZoomControl", () => {
  it("walks the steps, resets, disables at the ends, shows Fit", async () => {
    const fn = vi.fn(), fit = vi.fn();
    render(<ZoomControl defaultValue={130} onValueChange={fn} onFit={fit} />);
    await userEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(fn).toHaveBeenLastCalledWith(150);
    await userEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    expect(fn).toHaveBeenLastCalledWith(100);
    await userEvent.click(screen.getByRole("button", { name: /reset to 100%/ }));
    expect(fn).toHaveBeenLastCalledWith(100);
    await userEvent.click(screen.getByRole("button", { name: "Fit" }));
    expect(fit).toHaveBeenCalled();
  });
  it("disables at the limits", () => {
    const { rerender } = render(<ZoomControl value={800} />);
    expect(screen.getByRole("button", { name: "Zoom in" })).toBeDisabled();
    rerender(<ZoomControl value={10} />);
    expect(screen.getByRole("button", { name: "Zoom out" })).toBeDisabled();
  });
});

describe("EditHistoryList", () => {
  const entries = [{ id: "1", label: "Crop" }, { id: "2", label: "Brighten" }, { id: "3", label: "Filter" }];
  it("lists newest first, marks current and undone, jumps, undo and redo", async () => {
    const jump = vi.fn(), undo = vi.fn(), redo = vi.fn();
    render(<EditHistoryList entries={entries} currentId="2" onJump={jump} onUndo={undo} onRedo={redo} />);
    const items = screen.getAllByRole("listitem").map((li) => li.textContent);
    expect(items).toEqual(["Filter", "Brighten", "Crop"]);
    expect(screen.getByRole("button", { name: "Brighten" })).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("button", { name: "Filter" })).toHaveAttribute("data-undone");
    await userEvent.click(screen.getByRole("button", { name: "Crop" }));
    expect(jump).toHaveBeenCalledWith("1");
    await userEvent.click(screen.getByRole("button", { name: "Undo" }));
    await userEvent.click(screen.getByRole("button", { name: "Redo" }));
    expect(undo).toHaveBeenCalled();
    expect(redo).toHaveBeenCalled();
  });
  it("disables redo at the newest entry and shows empty text", () => {
    const { rerender } = render(<EditHistoryList entries={entries} currentId="3" onJump={() => {}} />);
    expect(screen.getByRole("button", { name: "Redo" })).toBeDisabled();
    rerender(<EditHistoryList entries={[]} currentId={null} onJump={() => {}} />);
    expect(screen.getByText("Nothing to undo yet.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Undo" })).toBeDisabled();
  });
});
