import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BowlsgreenJackPlacedRow } from "../src/components/bowlsgreen-jack-placed-row";
import { BowlsgreenMatPositionedRow } from "../src/components/bowlsgreen-mat-positioned-row";
import { BowlsgreenWoodsBiasCheckedRow } from "../src/components/bowlsgreen-woods-bias-checked-row";
import { BowlsgreenDrawSheetPinnedRow } from "../src/components/bowlsgreen-draw-sheet-pinned-row";
import { BowlsgreenEndCountAgreedRow } from "../src/components/bowlsgreen-end-count-agreed-row";
import { BowlsgreenGreenRolledRow } from "../src/components/bowlsgreen-green-rolled-row";
import { BowlsgreenWoodsPolishedRow } from "../src/components/bowlsgreen-woods-polished-row";
import { BowlsgreenVisitorsBookSignedRow } from "../src/components/bowlsgreen-visitors-book-signed-row";
import { BowlsgreenTeaRotaSetRow } from "../src/components/bowlsgreen-tea-rota-set-row";
import { BowlsgreenFixtureCardPostedRow } from "../src/components/bowlsgreen-fixture-card-posted-row";
import { BowlsgreenUmpireCalledRow } from "../src/components/bowlsgreen-umpire-called-row";
import { BowlsgreenMeasureTapeHandedRow } from "../src/components/bowlsgreen-measure-tape-handed-row";

describe("crown green bowls club green desk", () => {
  it("BowlsgreenJackPlacedRow", () => {
    const { rerender } = render(<BowlsgreenJackPlacedRow />);
    expect(screen.getByText("Not placed")).toBeTruthy();
    rerender(<BowlsgreenJackPlacedRow placed />);
    expect(screen.getByText("Placed")).toBeTruthy();
  });
  it("BowlsgreenMatPositionedRow", () => {
    const { rerender } = render(<BowlsgreenMatPositionedRow />);
    expect(screen.getByText("Not positioned")).toBeTruthy();
    rerender(<BowlsgreenMatPositionedRow positioned />);
    expect(screen.getByText("Positioned")).toBeTruthy();
  });
  it("BowlsgreenWoodsBiasCheckedRow", () => {
    const { rerender } = render(<BowlsgreenWoodsBiasCheckedRow />);
    expect(screen.getByText("Bias not checked")).toBeTruthy();
    rerender(<BowlsgreenWoodsBiasCheckedRow biasChecked />);
    expect(screen.getByText("Bias checked")).toBeTruthy();
  });
  it("BowlsgreenDrawSheetPinnedRow", () => {
    const { rerender } = render(<BowlsgreenDrawSheetPinnedRow />);
    expect(screen.getByText("Not pinned")).toBeTruthy();
    rerender(<BowlsgreenDrawSheetPinnedRow pinned />);
    expect(screen.getByText("Pinned")).toBeTruthy();
  });
  it("BowlsgreenEndCountAgreedRow", () => {
    const { rerender } = render(<BowlsgreenEndCountAgreedRow />);
    expect(screen.getByText("Not agreed")).toBeTruthy();
    rerender(<BowlsgreenEndCountAgreedRow agreed />);
    expect(screen.getByText("Agreed")).toBeTruthy();
  });
  it("BowlsgreenGreenRolledRow", () => {
    const { rerender } = render(<BowlsgreenGreenRolledRow />);
    expect(screen.getByText("Not rolled")).toBeTruthy();
    rerender(<BowlsgreenGreenRolledRow rolled />);
    expect(screen.getByText("Rolled")).toBeTruthy();
  });
  it("BowlsgreenWoodsPolishedRow", () => {
    const { rerender } = render(<BowlsgreenWoodsPolishedRow />);
    expect(screen.getByText("Not polished")).toBeTruthy();
    rerender(<BowlsgreenWoodsPolishedRow polished />);
    expect(screen.getByText("Polished")).toBeTruthy();
  });
  it("BowlsgreenVisitorsBookSignedRow", () => {
    const { rerender } = render(<BowlsgreenVisitorsBookSignedRow />);
    expect(screen.getByText("Not signed")).toBeTruthy();
    rerender(<BowlsgreenVisitorsBookSignedRow signed />);
    expect(screen.getByText("Signed")).toBeTruthy();
  });
  it("BowlsgreenTeaRotaSetRow", () => {
    const { rerender } = render(<BowlsgreenTeaRotaSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<BowlsgreenTeaRotaSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("BowlsgreenFixtureCardPostedRow", () => {
    const { rerender } = render(<BowlsgreenFixtureCardPostedRow />);
    expect(screen.getByText("Not posted")).toBeTruthy();
    rerender(<BowlsgreenFixtureCardPostedRow posted />);
    expect(screen.getByText("Posted")).toBeTruthy();
  });
  it("BowlsgreenUmpireCalledRow", () => {
    const { rerender } = render(<BowlsgreenUmpireCalledRow />);
    expect(screen.getByText("Not called")).toBeTruthy();
    rerender(<BowlsgreenUmpireCalledRow called />);
    expect(screen.getByText("Called")).toBeTruthy();
  });
  it("BowlsgreenMeasureTapeHandedRow", () => {
    const { rerender } = render(<BowlsgreenMeasureTapeHandedRow />);
    expect(screen.getByText("Not handed over")).toBeTruthy();
    rerender(<BowlsgreenMeasureTapeHandedRow handed />);
    expect(screen.getByText("Handed over")).toBeTruthy();
  });
});
