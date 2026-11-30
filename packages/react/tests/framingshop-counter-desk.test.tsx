import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { FramingshopMouldingChosenRow } from "../src/components/framingshop-moulding-chosen-row";
import { FramingshopArtworkMeasuredRow } from "../src/components/framingshop-artwork-measured-row";
import { FramingshopMatboardCutRow } from "../src/components/framingshop-matboard-cut-row";
import { FramingshopGlazingTypeSetRow } from "../src/components/framingshop-glazing-type-set-row";
import { FramingshopCornersJoinedRow } from "../src/components/framingshop-corners-joined-row";
import { FramingshopBackingBoardTapedRow } from "../src/components/framingshop-backing-board-taped-row";
import { FramingshopHangingWireFixedRow } from "../src/components/framingshop-hanging-wire-fixed-row";
import { FramingshopBumpersAttachedRow } from "../src/components/framingshop-bumpers-attached-row";
import { FramingshopGlassCleanedRow } from "../src/components/framingshop-glass-cleaned-row";
import { FramingshopSizeLabelWrittenRow } from "../src/components/framingshop-size-label-written-row";
import { FramingshopPickupDateGivenRow } from "../src/components/framingshop-pickup-date-given-row";
import { FramingshopDepositTakenRow } from "../src/components/framingshop-deposit-taken-row";

describe("picture framing workshop counter desk", () => {
  it("FramingshopMouldingChosenRow", () => {
    const { rerender } = render(<FramingshopMouldingChosenRow />);
    expect(screen.getByText("Not chosen")).toBeTruthy();
    rerender(<FramingshopMouldingChosenRow chosen />);
    expect(screen.getByText("Chosen")).toBeTruthy();
  });
  it("FramingshopArtworkMeasuredRow", () => {
    const { rerender } = render(<FramingshopArtworkMeasuredRow />);
    expect(screen.getByText("Not measured")).toBeTruthy();
    rerender(<FramingshopArtworkMeasuredRow measured />);
    expect(screen.getByText("Measured")).toBeTruthy();
  });
  it("FramingshopMatboardCutRow", () => {
    const { rerender } = render(<FramingshopMatboardCutRow />);
    expect(screen.getByText("Not cut")).toBeTruthy();
    rerender(<FramingshopMatboardCutRow cut />);
    expect(screen.getByText("Cut")).toBeTruthy();
  });
  it("FramingshopGlazingTypeSetRow", () => {
    const { rerender } = render(<FramingshopGlazingTypeSetRow />);
    expect(screen.getByText("Glazing not set")).toBeTruthy();
    rerender(<FramingshopGlazingTypeSetRow glazingSet />);
    expect(screen.getByText("Glazing set")).toBeTruthy();
  });
  it("FramingshopCornersJoinedRow", () => {
    const { rerender } = render(<FramingshopCornersJoinedRow />);
    expect(screen.getByText("Not joined")).toBeTruthy();
    rerender(<FramingshopCornersJoinedRow joined />);
    expect(screen.getByText("Joined")).toBeTruthy();
  });
  it("FramingshopBackingBoardTapedRow", () => {
    const { rerender } = render(<FramingshopBackingBoardTapedRow />);
    expect(screen.getByText("Not taped")).toBeTruthy();
    rerender(<FramingshopBackingBoardTapedRow taped />);
    expect(screen.getByText("Taped")).toBeTruthy();
  });
  it("FramingshopHangingWireFixedRow", () => {
    const { rerender } = render(<FramingshopHangingWireFixedRow />);
    expect(screen.getByText("Wire not fixed")).toBeTruthy();
    rerender(<FramingshopHangingWireFixedRow wireFixed />);
    expect(screen.getByText("Wire fixed")).toBeTruthy();
  });
  it("FramingshopBumpersAttachedRow", () => {
    const { rerender } = render(<FramingshopBumpersAttachedRow />);
    expect(screen.getByText("Not attached")).toBeTruthy();
    rerender(<FramingshopBumpersAttachedRow attached />);
    expect(screen.getByText("Attached")).toBeTruthy();
  });
  it("FramingshopGlassCleanedRow", () => {
    const { rerender } = render(<FramingshopGlassCleanedRow />);
    expect(screen.getByText("Not cleaned")).toBeTruthy();
    rerender(<FramingshopGlassCleanedRow cleaned />);
    expect(screen.getByText("Cleaned")).toBeTruthy();
  });
  it("FramingshopSizeLabelWrittenRow", () => {
    const { rerender } = render(<FramingshopSizeLabelWrittenRow />);
    expect(screen.getByText("Not written")).toBeTruthy();
    rerender(<FramingshopSizeLabelWrittenRow written />);
    expect(screen.getByText("Written")).toBeTruthy();
  });
  it("FramingshopPickupDateGivenRow", () => {
    const { rerender } = render(<FramingshopPickupDateGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<FramingshopPickupDateGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
  it("FramingshopDepositTakenRow", () => {
    const { rerender } = render(<FramingshopDepositTakenRow />);
    expect(screen.getByText("Not taken")).toBeTruthy();
    rerender(<FramingshopDepositTakenRow taken />);
    expect(screen.getByText("Taken")).toBeTruthy();
  });
});
