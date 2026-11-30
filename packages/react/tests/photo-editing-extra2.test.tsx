import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PhotoFilterStrip } from "../src/components/photo-filter-strip";
import { CropRatioChips } from "../src/components/crop-ratio-chips";
import { AdjustmentSliderRow } from "../src/components/adjustment-slider-row";
import { BeforeAfterCompare } from "../src/components/before-after-compare";
import { RotateFlipToolbar } from "../src/components/rotate-flip-toolbar";
import { StickerTrayTile } from "../src/components/sticker-tray-tile";
import { TextOverlayStylePicker } from "../src/components/text-overlay-style-picker";
import { UndoRedoBar } from "../src/components/undo-redo-bar";
import { AspectGuideOverlay } from "../src/components/aspect-guide-overlay";
import { ExportQualitySlider } from "../src/components/export-quality-slider";
import { BatchSelectThumbnail } from "../src/components/batch-select-thumbnail";
import { PresetSaveCard } from "../src/components/preset-save-card";


describe("PhotoFilterStrip", () => {
  it("selects a filter", () => {
    const onValueChange = vi.fn();
    render(<PhotoFilterStrip filters={[{ id: "none", name: "Original" }, { id: "warm", name: "Warm" }]} defaultValue="none" onValueChange={onValueChange} />);
    expect(screen.getByRole("radio", { name: /Original/ })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: /Warm/ }));
    expect(onValueChange).toHaveBeenCalledWith("warm");
  });
});

describe("CropRatioChips", () => {
  it("picks a ratio", () => {
    const onValueChange = vi.fn();
    render(<CropRatioChips defaultValue="free" onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "1:1" }));
    expect(onValueChange).toHaveBeenCalledWith("1:1");
  });
});

describe("AdjustmentSliderRow", () => {
  it("changes and resets", () => {
    const onValueChange = vi.fn();
    const onReset = vi.fn();
    render(<AdjustmentSliderRow label="Brightness" value={12} onValueChange={onValueChange} onReset={onReset} />);
    expect(screen.getByText("+12")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Brightness"), { target: { value: "30" } });
    expect(onValueChange).toHaveBeenCalledWith(30);
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(onReset).toHaveBeenCalledOnce();
  });
});

describe("BeforeAfterCompare", () => {
  it("moves the handle with arrow keys", () => {
    const onPositionChange = vi.fn();
    render(<BeforeAfterCompare position={0.5} onPositionChange={onPositionChange} />);
    const slider = screen.getByRole("slider", { name: "Compare position" });
    expect(slider).toHaveAttribute("aria-valuenow", "50");
    fireEvent.keyDown(slider, { key: "ArrowLeft" });
    expect(onPositionChange).toHaveBeenCalledWith(0.45);
  });
});

describe("RotateFlipToolbar", () => {
  it("fires all four actions", () => {
    const fns = { onRotateCw: vi.fn(), onRotateCcw: vi.fn(), onFlipHorizontal: vi.fn(), onFlipVertical: vi.fn() };
    render(<RotateFlipToolbar {...fns} />);
    fireEvent.click(screen.getByRole("button", { name: "Rotate clockwise" }));
    fireEvent.click(screen.getByRole("button", { name: "Rotate counterclockwise" }));
    fireEvent.click(screen.getByRole("button", { name: "Flip horizontal" }));
    fireEvent.click(screen.getByRole("button", { name: "Flip vertical" }));
    Object.values(fns).forEach((f) => expect(f).toHaveBeenCalledOnce());
  });
});

describe("StickerTrayTile", () => {
  it("places the sticker", () => {
    const onSelect = vi.fn();
    render(<StickerTrayTile name="party hat" onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("button", { name: "Add party hat" }));
    expect(onSelect).toHaveBeenCalledOnce();
  });
});

describe("TextOverlayStylePicker", () => {
  it("picks a style", () => {
    const onValueChange = vi.fn();
    render(<TextOverlayStylePicker defaultValue="bold" onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("radio", { name: /Outline/ }));
    expect(onValueChange).toHaveBeenCalledWith("outline");
  });
});

describe("UndoRedoBar", () => {
  it("disables at the ends of history", () => {
    const onUndo = vi.fn();
    render(<UndoRedoBar canUndo canRedo={false} undoLabel="Undo crop" onUndo={onUndo} />);
    expect(screen.getByRole("button", { name: /Redo/ })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: /Undo crop/ }));
    expect(onUndo).toHaveBeenCalledOnce();
  });
});

describe("AspectGuideOverlay", () => {
  it("renders thirds grid lines", () => {
    const { container } = render(<AspectGuideOverlay guide="thirds" />);
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    expect((container.firstChild as HTMLElement).children.length).toBe(4);
  });
});

describe("ExportQualitySlider", () => {
  it("shows quality and size estimate", () => {
    const onQualityChange = vi.fn();
    render(<ExportQualitySlider quality={85} estimatedSize="1.2 MB" format="JPG" onQualityChange={onQualityChange} />);
    expect(screen.getByText("85%")).toBeInTheDocument();
    expect(screen.getByText("~1.2 MB")).toBeInTheDocument();
    expect(screen.getByText("JPG")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Export quality"), { target: { value: "60" } });
    expect(onQualityChange).toHaveBeenCalledWith(60);
  });
});

describe("BatchSelectThumbnail", () => {
  it("toggles with an order badge", () => {
    const onSelect = vi.fn();
    render(<BatchSelectThumbnail name="IMG_2041.jpg" selected selectionIndex={3} onSelect={onSelect} />);
    const box = screen.getByRole("checkbox", { name: "IMG_2041.jpg" });
    expect(box).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText("3")).toBeInTheDocument();
    fireEvent.click(box);
    expect(onSelect).toHaveBeenCalledWith(false);
  });
});

describe("PresetSaveCard", () => {
  it("applies and deletes the preset", () => {
    const onApply = vi.fn();
    const onDelete = vi.fn();
    render(<PresetSaveCard title="Golden hour" summary="Warm filter, +12 contrast" onApply={onApply} onDelete={onDelete} />);
    fireEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(onApply).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(onDelete).toHaveBeenCalledOnce();
  });
});
