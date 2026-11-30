import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RowCounterTile, YarnGaugeSwatchRow, PatternSizePickerRow, YardageNeedRow, SeamAllowanceNoteRow, StitchAbbrevChip, ProjectQueueRow, NeedleSizeChip, TechniqueSkillChip, FittingAdjustmentRow, YarnStashRow, FinishedMeasurementsTile } from "../src";

describe("RowCounterTile", () => {
  it("adds and undoes rows", () => {
    const f = vi.fn();
    render(<RowCounterTile row={12} totalRows={40} onRowChange={f} />);
    expect(screen.getByText("Row 12 of 40")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Add row" }));
    expect(f).toHaveBeenCalledWith(13);
    fireEvent.click(screen.getByRole("button", { name: "Undo row" }));
    expect(f).toHaveBeenCalledWith(11);
  });
  it("stops at the ends", () => {
    const { rerender } = render(<RowCounterTile row={0} onRowChange={() => {}} />);
    expect(screen.getByText("Row 0")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Undo row" })).toBeDisabled();
    rerender(<RowCounterTile row={40} totalRows={40} onRowChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Add row" })).toBeDisabled();
  });
});
describe("YarnGaugeSwatchRow", () => {
  it("compares with the pattern in words", () => {
    const { rerender } = render(<YarnGaugeSwatchRow stitches={22} rows={30} patternStitches={22} />);
    expect(screen.getByText("Gauge: 22 sts x 30 rows")).toBeInTheDocument();
    expect(screen.getByText("Matches pattern")).toBeInTheDocument();
    rerender(<YarnGaugeSwatchRow stitches={24} rows={30} patternStitches={22} />);
    expect(screen.getByText("2 stitches tighter than pattern")).toBeInTheDocument();
    rerender(<YarnGaugeSwatchRow stitches={21} rows={30} patternStitches={22} />);
    expect(screen.getByText("1 stitch looser than pattern")).toBeInTheDocument();
    rerender(<YarnGaugeSwatchRow stitches={21} rows={30} />);
    expect(screen.queryByText(/pattern/)).toBeNull();
  });
});
describe("PatternSizePickerRow", () => {
  it("selects by click and arrows with wrap", () => {
    const f = vi.fn();
    const { rerender } = render(<PatternSizePickerRow sizes={["S", "M", "L"]} value="M" onValueChange={f} />);
    expect(screen.getByRole("radio", { name: /M/ })).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(screen.getByRole("radio", { name: /M/ }), { key: "ArrowRight" });
    expect(f).toHaveBeenCalledWith("L");
    fireEvent.keyDown(screen.getByRole("radio", { name: /M/ }), { key: "ArrowLeft" });
    expect(f).toHaveBeenCalledWith("S");
    fireEvent.click(screen.getByRole("radio", { name: "L" }));
    expect(f).toHaveBeenCalledWith("L");
    rerender(<PatternSizePickerRow sizes={["S", "M", "L"]} value="L" onValueChange={f} />);
    fireEvent.keyDown(screen.getByRole("radio", { name: /L/ }), { key: "ArrowRight" });
    expect(f).toHaveBeenLastCalledWith("S");
  });
  it("keeps one tab stop", () => {
    render(<PatternSizePickerRow sizes={["S", "M"]} value="XL" onValueChange={() => {}} />);
    expect(screen.getAllByRole("radio").filter((r) => r.tabIndex === 0)).toHaveLength(1);
  });
});
describe("YardageNeedRow", () => {
  it("says Enough or Short", () => {
    const { rerender } = render(<YardageNeedRow fabric="Linen" need={2.5} have={2} width="112 cm wide" />);
    expect(screen.getByText("Need 2.5 yd, have 2 yd \u00b7 112 cm wide")).toBeInTheDocument();
    expect(screen.getByText("Short 0.5 yd")).toBeInTheDocument();
    rerender(<YardageNeedRow fabric="Linen" need={2.5} have={3} />);
    expect(screen.getByText("Enough")).toBeInTheDocument();
    rerender(<YardageNeedRow fabric="Linen" need={2} />);
    expect(screen.getByText("Need 2 yd")).toBeInTheDocument();
    expect(screen.queryByText("Enough")).toBeNull();
  });
});
describe("SeamAllowanceNoteRow", () => {
  it("writes amount and place", () => {
    render(<SeamAllowanceNoteRow allowance={1.5} where="Side seams" note="Press open" />);
    expect(screen.getByText("1.5 cm seam")).toBeInTheDocument();
    expect(screen.getByText("Side seams")).toBeInTheDocument();
    expect(screen.getByText("Press open")).toBeInTheDocument();
  });
});
describe("StitchAbbrevChip", () => {
  it("shows both forms", () => {
    render(<StitchAbbrevChip abbr="k2tog" meaning="knit two together" />);
    expect(screen.getByText("k2tog")).toBeInTheDocument();
    expect(screen.getByText("knit two together")).toBeInTheDocument();
  });
});
describe("ProjectQueueRow", () => {
  it("writes status and starts queued items", () => {
    const f = vi.fn();
    const { rerender } = render(<ProjectQueueRow name="Cardigan" position={2} status="queued" onStart={f} />);
    expect(screen.getByText("Queued")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Start Cardigan" }));
    expect(f).toHaveBeenCalled();
    rerender(<ProjectQueueRow name="Cardigan" position={2} status="active" onStart={f} />);
    expect(screen.getByText("On the needles")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<ProjectQueueRow name="Cardigan" position={2} status="done" />);
    expect(screen.getByText("Done")).toBeInTheDocument();
    rerender(<ProjectQueueRow name="Cardigan" position={2} status="paused" />);
    expect(screen.getByText("Paused")).toBeInTheDocument();
  });
});
describe("NeedleSizeChip", () => {
  it("says In use or Free", () => {
    const { rerender } = render(<NeedleSizeChip size="4.0 mm" kind="circular 80 cm" inUse />);
    expect(screen.getByText("In use")).toBeInTheDocument();
    expect(screen.getByText("circular 80 cm")).toBeInTheDocument();
    rerender(<NeedleSizeChip size="4.0 mm" inUse={false} />);
    expect(screen.getByText("Free")).toBeInTheDocument();
  });
});
describe("TechniqueSkillChip", () => {
  it("says Know it or To learn", () => {
    const { rerender } = render(<TechniqueSkillChip technique="Short rows" known />);
    expect(screen.getByText("Know it")).toBeInTheDocument();
    rerender(<TechniqueSkillChip technique="Short rows" known={false} />);
    expect(screen.getByText("To learn")).toBeInTheDocument();
  });
});
describe("FittingAdjustmentRow", () => {
  it("writes the change in words", () => {
    const { rerender } = render(<FittingAdjustmentRow area="Bust" change={2} />);
    expect(screen.getByText("Add 2 cm")).toBeInTheDocument();
    rerender(<FittingAdjustmentRow area="Sleeve" change={-1.5} />);
    expect(screen.getByText("Remove 1.5 cm")).toBeInTheDocument();
    rerender(<FittingAdjustmentRow area="Hem" change={0} />);
    expect(screen.getByText("No change")).toBeInTheDocument();
  });
});
describe("YarnStashRow", () => {
  it("writes the skein count", () => {
    const { rerender } = render(<YarnStashRow yarn="DK merino" color="#7a8a6f" skeins={3} colorName="Sage" weight="100 g" />);
    expect(screen.getByText("3 skeins")).toBeInTheDocument();
    expect(screen.getByText("Sage \u00b7 100 g")).toBeInTheDocument();
    rerender(<YarnStashRow yarn="DK merino" color="#7a8a6f" skeins={1} />);
    expect(screen.getByText("1 skein")).toBeInTheDocument();
    rerender(<YarnStashRow yarn="DK merino" color="#7a8a6f" skeins={0} />);
    expect(screen.getByText("Used up")).toBeInTheDocument();
  });
});
describe("FinishedMeasurementsTile", () => {
  it("lists measurements with the size", () => {
    render(<FinishedMeasurementsTile size="M" items={[{ name: "Chest", value: 96 }, { name: "Length", value: 58 }]} />);
    expect(screen.getByText(/size M/)).toBeInTheDocument();
    expect(screen.getByText("Chest")).toBeInTheDocument();
    expect(screen.getByText("96 cm")).toBeInTheDocument();
    expect(screen.getByText("58 cm")).toBeInTheDocument();
  });
});
