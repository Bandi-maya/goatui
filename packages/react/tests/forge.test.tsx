import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ForgeCommissionBriefRow, ForgeBilletGradeRow, ForgeQuenchRow, ForgeTemperRow, ForgeEdgeGrindRow, ForgeHandleFitRow, ForgeSharpeningRow, ForgeApprenticeShiftRow, ForgeEngravingRow, ForgeDeliveryCrateRow, ForgeHeatStageRow, ForgeLeadTimeRow } from "../src";

describe("forge rows", () => {
  it("ForgeCommissionBriefRow says Received or Not received", () => {
    const { rerender } = render(<ForgeCommissionBriefRow received note="Garden gate hinges" />);
    expect(screen.getByText("Garden gate hinges")).toBeInTheDocument();
    expect(screen.getByText("Received")).toBeInTheDocument();
    rerender(<ForgeCommissionBriefRow received={false} />);
    expect(screen.getByText("Commission")).toBeInTheDocument();
    expect(screen.getByText("Not received")).toBeInTheDocument();
  });
  it("ForgeBilletGradeRow says Certified or Not certified", () => {
    const { rerender } = render(<ForgeBilletGradeRow grade="1095 carbon" certified />);
    expect(screen.getByText("1095 carbon")).toBeInTheDocument();
    expect(screen.getByText("Certified")).toBeInTheDocument();
    rerender(<ForgeBilletGradeRow grade="5160 spring" certified={false} />);
    expect(screen.getByText("5160 spring")).toBeInTheDocument();
    expect(screen.getByText("Not certified")).toBeInTheDocument();
  });
  it("ForgeQuenchRow says Quenched or Not quenched", () => {
    const { rerender } = render(<ForgeQuenchRow medium="Oil" quenched />);
    expect(screen.getByText("Oil")).toBeInTheDocument();
    expect(screen.getByText("Quenched")).toBeInTheDocument();
    rerender(<ForgeQuenchRow medium="Water" quenched={false} />);
    expect(screen.getByText("Water")).toBeInTheDocument();
    expect(screen.getByText("Not quenched")).toBeInTheDocument();
  });
  it("ForgeTemperRow says Tempered or Not tempered", () => {
    const { rerender } = render(<ForgeTemperRow temper="200 C, 2 hours" tempered />);
    expect(screen.getByText("200 C, 2 hours")).toBeInTheDocument();
    expect(screen.getByText("Tempered")).toBeInTheDocument();
    rerender(<ForgeTemperRow temper="180 C, 1 hour" tempered={false} />);
    expect(screen.getByText("180 C, 1 hour")).toBeInTheDocument();
    expect(screen.getByText("Not tempered")).toBeInTheDocument();
  });
  it("ForgeEdgeGrindRow says Ground or Not ground", () => {
    const { rerender } = render(<ForgeEdgeGrindRow edge="Convex edge" ground />);
    expect(screen.getByText("Convex edge")).toBeInTheDocument();
    expect(screen.getByText("Ground")).toBeInTheDocument();
    rerender(<ForgeEdgeGrindRow edge="Flat edge" ground={false} />);
    expect(screen.getByText("Flat edge")).toBeInTheDocument();
    expect(screen.getByText("Not ground")).toBeInTheDocument();
  });
  it("ForgeHandleFitRow says Fitted or Not fitted", () => {
    const { rerender } = render(<ForgeHandleFitRow handle="Walnut scales" fitted />);
    expect(screen.getByText("Walnut scales")).toBeInTheDocument();
    expect(screen.getByText("Fitted")).toBeInTheDocument();
    rerender(<ForgeHandleFitRow handle="Ash handle" fitted={false} />);
    expect(screen.getByText("Ash handle")).toBeInTheDocument();
    expect(screen.getByText("Not fitted")).toBeInTheDocument();
  });
  it("ForgeSharpeningRow says Sharpened or Not sharpened", () => {
    const { rerender } = render(<ForgeSharpeningRow angle="20 degrees" sharpened />);
    expect(screen.getByText("20 degrees")).toBeInTheDocument();
    expect(screen.getByText("Sharpened")).toBeInTheDocument();
    rerender(<ForgeSharpeningRow angle="25 degrees" sharpened={false} />);
    expect(screen.getByText("25 degrees")).toBeInTheDocument();
    expect(screen.getByText("Not sharpened")).toBeInTheDocument();
  });
  it("ForgeApprenticeShiftRow says Scheduled or Not scheduled", () => {
    const { rerender } = render(<ForgeApprenticeShiftRow shift="Tue 9 to 1" scheduled />);
    expect(screen.getByText("Tue 9 to 1")).toBeInTheDocument();
    expect(screen.getByText("Scheduled")).toBeInTheDocument();
    rerender(<ForgeApprenticeShiftRow shift="Wed 1 to 5" scheduled={false} />);
    expect(screen.getByText("Wed 1 to 5")).toBeInTheDocument();
    expect(screen.getByText("Not scheduled")).toBeInTheDocument();
  });
  it("ForgeEngravingRow says Engraved or Not engraved", () => {
    const { rerender } = render(<ForgeEngravingRow text="Initials M.R." engraved />);
    expect(screen.getByText("Initials M.R.")).toBeInTheDocument();
    expect(screen.getByText("Engraved")).toBeInTheDocument();
    rerender(<ForgeEngravingRow text="Maker mark" engraved={false} />);
    expect(screen.getByText("Maker mark")).toBeInTheDocument();
    expect(screen.getByText("Not engraved")).toBeInTheDocument();
  });
  it("ForgeDeliveryCrateRow says Packed or Not packed", () => {
    const { rerender } = render(<ForgeDeliveryCrateRow crate="Crate 12" packed />);
    expect(screen.getByText("Crate 12")).toBeInTheDocument();
    expect(screen.getByText("Packed")).toBeInTheDocument();
    rerender(<ForgeDeliveryCrateRow crate="Crate 13" packed={false} />);
    expect(screen.getByText("Crate 13")).toBeInTheDocument();
    expect(screen.getByText("Not packed")).toBeInTheDocument();
  });
  it("ForgeHeatStageRow says the stage", () => {
    const { rerender } = render(<ForgeHeatStageRow stage="cold" />);
    expect(screen.getByText("Cold")).toBeInTheDocument();
    for (const [stage, word] of [["warming", "Warming"], ["working", "Working heat"], ["cooling", "Cooling"]] as const) {
      rerender(<ForgeHeatStageRow stage={stage} />);
      expect(screen.getByText(word)).toBeInTheDocument();
    }
  });
  it("ForgeLeadTimeRow shows weeks", () => {
    const { rerender } = render(<ForgeLeadTimeRow weeks={6} />);
    expect(screen.getByText("6 weeks")).toBeInTheDocument();
    expect(screen.getByText("Quoted")).toBeInTheDocument();
    rerender(<ForgeLeadTimeRow weeks={1} />);
    expect(screen.getByText("1 week")).toBeInTheDocument();
  });
});
