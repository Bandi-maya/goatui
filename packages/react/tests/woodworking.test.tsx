import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CutListRow, LumberStockTile, FastenerSizeRow, SandpaperGritStepChip, SafetyGearChecklistRow, JointTypePickerRow, FinishCoatScheduleRow, ToolBorrowLogRow, StudMarkerNoteRow, PaintSwatchRow, PartLabelTag, RepairBeforeAfterTile } from "../src";

describe("CutListRow", () => {
  it("toggles and writes Cut or To cut", () => {
    const f = vi.fn();
    const { rerender } = render(<CutListRow part="Side panel" qty={2} size="720 x 300 x 18 mm" material="Birch ply" cut={false} onCutChange={f} />);
    expect(screen.getByText("To cut")).toBeInTheDocument();
    expect(screen.getByText("2 x Side panel")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: "Side panel, cut" }));
    expect(f).toHaveBeenCalledWith(true);
    rerender(<CutListRow part="Side panel" qty={2} size="720 mm" cut />);
    expect(screen.getByText("Cut")).toBeInTheDocument();
  });
});
describe("LumberStockTile", () => {
  it("says in, low or out", () => {
    const { rerender } = render(<LumberStockTile species="Pine" size="2 x 4" length="8 ft" pieces={9} />);
    expect(screen.getByText("In stock")).toBeInTheDocument();
    rerender(<LumberStockTile species="Pine" size="2 x 4" pieces={2} />);
    expect(screen.getByText("Low stock")).toBeInTheDocument();
    rerender(<LumberStockTile species="Pine" size="2 x 4" pieces={1} />);
    expect(screen.getByText("1 piece")).toBeInTheDocument();
    rerender(<LumberStockTile species="Pine" size="2 x 4" pieces={0} />);
    expect(screen.getByText("Out of stock")).toBeInTheDocument();
  });
});
describe("FastenerSizeRow", () => {
  it("shows size, note and count", () => {
    render(<FastenerSizeRow fastener="Wood screw" size="#8 x 40 mm" count={24} note="Pilot 3 mm" />);
    expect(screen.getByText("#8 x 40 mm \u00b7 Pilot 3 mm")).toBeInTheDocument();
    expect(screen.getByText("x 24")).toBeInTheDocument();
  });
});
describe("SandpaperGritStepChip", () => {
  it("marks done, now and next", () => {
    render(<SandpaperGritStepChip grits={[80, 120, 220]} current={1} />);
    const items = screen.getByRole("list", { name: "Sanding steps" }).querySelectorAll("li");
    expect(items[0]).toHaveTextContent("80 gritDone");
    expect(items[1]).toHaveAttribute("aria-current", "step");
    expect(items[1]).toHaveTextContent("Now");
    expect(items[2]).toHaveTextContent("Next");
  });
});
describe("SafetyGearChecklistRow", () => {
  it("writes On or Not on", () => {
    const f = vi.fn();
    const { rerender } = render(<SafetyGearChecklistRow gear="Safety glasses" worn={false} onWornChange={f} reason="Flying chips" />);
    expect(screen.getByText("Not on")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: "Safety glasses, on" }));
    expect(f).toHaveBeenCalledWith(true);
    rerender(<SafetyGearChecklistRow gear="Safety glasses" worn />);
    expect(screen.getByText("On")).toBeInTheDocument();
    expect(screen.queryByRole("checkbox")).toBeNull();
  });
});
describe("JointTypePickerRow", () => {
  const opts = [{ id: "butt", name: "Butt", hint: "Quick" }, { id: "dado", name: "Dado" }, { id: "dove", name: "Dovetail" }];
  it("selects by click and arrows with wrap", () => {
    const f = vi.fn();
    const { rerender } = render(<JointTypePickerRow options={opts} value="dado" onValueChange={f} />);
    expect(screen.getByRole("radio", { name: /Dado/ })).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(screen.getByRole("radio", { name: /Dado/ }), { key: "ArrowRight" });
    expect(f).toHaveBeenCalledWith("dove");
    fireEvent.keyDown(screen.getByRole("radio", { name: /Dado/ }), { key: "ArrowLeft" });
    expect(f).toHaveBeenCalledWith("butt");
    fireEvent.click(screen.getByRole("radio", { name: /Dovetail/ }));
    expect(f).toHaveBeenCalledWith("dove");
    rerender(<JointTypePickerRow options={opts} value="dove" onValueChange={f} />);
    fireEvent.keyDown(screen.getByRole("radio", { name: /Dovetail/ }), { key: "ArrowRight" });
    expect(f).toHaveBeenLastCalledWith("butt");
  });
  it("keeps one tab stop", () => {
    render(<JointTypePickerRow options={opts} value="none" onValueChange={() => {}} />);
    expect(screen.getAllByRole("radio").filter((r) => r.tabIndex === 0)).toHaveLength(1);
  });
});
describe("FinishCoatScheduleRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<FinishCoatScheduleRow coat={1} product="Danish oil" status="applied" when="Mar 4, 6 pm" />);
    expect(screen.getByText("Applied")).toBeInTheDocument();
    expect(screen.getByText("Coat 1: Danish oil")).toBeInTheDocument();
    rerender(<FinishCoatScheduleRow coat={2} product="Danish oil" status="waiting" />);
    expect(screen.getByText("Drying")).toBeInTheDocument();
    rerender(<FinishCoatScheduleRow coat={2} product="Danish oil" status="due" />);
    expect(screen.getByText("Ready for coat")).toBeInTheDocument();
  });
});
describe("ToolBorrowLogRow", () => {
  it("marks returned", () => {
    const f = vi.fn();
    const { rerender } = render(<ToolBorrowLogRow tool="Circular saw" person="Dev" since="Mar 1" onReturned={f} />);
    expect(screen.getByText("Out")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mark Circular saw returned" }));
    expect(f).toHaveBeenCalled();
    rerender(<ToolBorrowLogRow tool="Circular saw" person="Dev" since="Mar 1" returned onReturned={f} />);
    expect(screen.getAllByText("Returned")).toHaveLength(1);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("StudMarkerNoteRow", () => {
  it("writes the position", () => {
    render(<StudMarkerNoteRow distance={40} from="left corner" note="Wiring above" />);
    expect(screen.getByText("Stud at 40 cm from left corner")).toBeInTheDocument();
    expect(screen.getByText("Wiring above")).toBeInTheDocument();
  });
});
describe("PaintSwatchRow", () => {
  it("picks and shows Selected", () => {
    const f = vi.fn();
    const { rerender } = render(<PaintSwatchRow name="Warm clay" code="WC 12" color="#c08a6a" sheen="Matte" onPick={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Use Warm clay" }));
    expect(f).toHaveBeenCalled();
    expect(screen.getByText("WC 12 \u00b7 Matte")).toBeInTheDocument();
    rerender(<PaintSwatchRow name="Warm clay" color="#c08a6a" selected onPick={f} />);
    expect(screen.getByText("Selected")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("PartLabelTag", () => {
  it("shows id and name", () => {
    render(<PartLabelTag id="A1" name="Left side" />);
    expect(screen.getByText("A1")).toBeInTheDocument();
    expect(screen.getByText("Left side")).toBeInTheDocument();
  });
});
describe("RepairBeforeAfterTile", () => {
  it("captions both photos", () => {
    render(<RepairBeforeAfterTile title="Chair leg" beforeSrc="a.png" />);
    expect(screen.getByText("Before")).toBeInTheDocument();
    expect(screen.getByText("After")).toBeInTheDocument();
    expect(screen.getByAltText("Chair leg, before")).toBeInTheDocument();
    expect(screen.getByText("No photo")).toBeInTheDocument();
  });
});
