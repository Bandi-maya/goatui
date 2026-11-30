import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ToolwallColourChipRow } from "../src/components/toolwall-colour-chip-row";
import { ToolwallTintCodeRow } from "../src/components/toolwall-tint-code-row";
import { ToolwallSandpaperGritRow } from "../src/components/toolwall-sandpaper-grit-row";
import { ToolwallBrushSizeRow } from "../src/components/toolwall-brush-size-row";
import { ToolwallDustSheetRow } from "../src/components/toolwall-dust-sheet-row";
import { ToolwallSealantRow } from "../src/components/toolwall-sealant-row";
import { ToolwallSpareBatteryRow } from "../src/components/toolwall-spare-battery-row";
import { ToolwallSawBladeRow } from "../src/components/toolwall-saw-blade-row";
import { ToolwallSpiritLevelRow } from "../src/components/toolwall-spirit-level-row";
import { ToolwallLadderRatingRow } from "../src/components/toolwall-ladder-rating-row";
import { ToolwallWallPlugsRow } from "../src/components/toolwall-wall-plugs-row";
import { ToolwallTinSealedRow } from "../src/components/toolwall-tin-sealed-row";

describe("hardware counter", () => {
  it("ToolwallColourChipRow", () => {
    const { rerender } = render(<ToolwallColourChipRow />);
    expect(screen.getByText("Not chosen")).toBeTruthy();
    rerender(<ToolwallColourChipRow chosen />);
    expect(screen.getByText("Chosen")).toBeTruthy();
  });
  it("ToolwallTintCodeRow", () => {
    const { rerender } = render(<ToolwallTintCodeRow />);
    expect(screen.getByText("Not labelled")).toBeTruthy();
    rerender(<ToolwallTintCodeRow labelled />);
    expect(screen.getByText("Labelled")).toBeTruthy();
  });
  it("ToolwallSandpaperGritRow", () => {
    const { rerender } = render(<ToolwallSandpaperGritRow />);
    expect(screen.getByText("Not picked")).toBeTruthy();
    rerender(<ToolwallSandpaperGritRow picked />);
    expect(screen.getByText("Picked")).toBeTruthy();
  });
  it("ToolwallBrushSizeRow", () => {
    const { rerender } = render(<ToolwallBrushSizeRow />);
    expect(screen.getByText("Not chosen")).toBeTruthy();
    rerender(<ToolwallBrushSizeRow chosen />);
    expect(screen.getByText("Chosen")).toBeTruthy();
  });
  it("ToolwallDustSheetRow", () => {
    const { rerender } = render(<ToolwallDustSheetRow />);
    expect(screen.getByText("Not added")).toBeTruthy();
    rerender(<ToolwallDustSheetRow added />);
    expect(screen.getByText("Added")).toBeTruthy();
  });
  it("ToolwallSealantRow", () => {
    const { rerender } = render(<ToolwallSealantRow />);
    expect(screen.getByText("Not loaded")).toBeTruthy();
    rerender(<ToolwallSealantRow loaded />);
    expect(screen.getByText("Loaded")).toBeTruthy();
  });
  it("ToolwallSpareBatteryRow", () => {
    const { rerender } = render(<ToolwallSpareBatteryRow />);
    expect(screen.getByText("Not charged")).toBeTruthy();
    rerender(<ToolwallSpareBatteryRow charged />);
    expect(screen.getByText("Charged")).toBeTruthy();
  });
  it("ToolwallSawBladeRow", () => {
    const { rerender } = render(<ToolwallSawBladeRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<ToolwallSawBladeRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("ToolwallSpiritLevelRow", () => {
    const { rerender } = render(<ToolwallSpiritLevelRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<ToolwallSpiritLevelRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("ToolwallLadderRatingRow", () => {
    const { rerender } = render(<ToolwallLadderRatingRow />);
    expect(screen.getByText("Not shown")).toBeTruthy();
    rerender(<ToolwallLadderRatingRow shown />);
    expect(screen.getByText("Shown")).toBeTruthy();
  });
  it("ToolwallWallPlugsRow", () => {
    const { rerender } = render(<ToolwallWallPlugsRow />);
    expect(screen.getByText("Not supplied")).toBeTruthy();
    rerender(<ToolwallWallPlugsRow supplied />);
    expect(screen.getByText("Supplied")).toBeTruthy();
  });
  it("ToolwallTinSealedRow", () => {
    const { rerender } = render(<ToolwallTinSealedRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<ToolwallTinSealedRow sealed />);
    expect(screen.getByText("Sealed")).toBeTruthy();
  });
});
