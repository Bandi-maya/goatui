import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ReedweaverReedsSoakedRow } from "../src/components/reedweaver-reeds-soaked-row";
import { ReedweaverReedsMellowedRow } from "../src/components/reedweaver-reeds-mellowed-row";
import { ReedweaverBaseStakesPiercedRow } from "../src/components/reedweaver-base-stakes-pierced-row";
import { ReedweaverUprightsBentRow } from "../src/components/reedweaver-uprights-bent-row";
import { ReedweaverRandingRowsWovenRow } from "../src/components/reedweaver-randing-rows-woven-row";
import { ReedweaverHandlesBoundRow } from "../src/components/reedweaver-handles-bound-row";
import { ReedweaverRimsLashedRow } from "../src/components/reedweaver-rims-lashed-row";
import { ReedweaverChairSeatCanedRow } from "../src/components/reedweaver-chair-seat-caned-row";
import { ReedweaverBasketBasesSquaredRow } from "../src/components/reedweaver-basket-bases-squared-row";
import { ReedweaverBinderCaneSplitRow } from "../src/components/reedweaver-binder-cane-split-row";
import { ReedweaverSoakTroughCoveredRow } from "../src/components/reedweaver-soak-trough-covered-row";
import { ReedweaverOrderBookEnteredRow } from "../src/components/reedweaver-order-book-entered-row";

describe("reedweaver reed workshop", () => {
  it("ReedweaverReedsSoakedRow", () => {
    const { rerender } = render(<ReedweaverReedsSoakedRow />);
    expect(screen.getByText("Not soaked")).toBeTruthy();
    rerender(<ReedweaverReedsSoakedRow soaked />);
    expect(screen.getByText("Soaked")).toBeTruthy();
  });
  it("ReedweaverReedsMellowedRow", () => {
    const { rerender } = render(<ReedweaverReedsMellowedRow />);
    expect(screen.getByText("Not mellowed")).toBeTruthy();
    rerender(<ReedweaverReedsMellowedRow mellowed />);
    expect(screen.getByText("Mellowed")).toBeTruthy();
  });
  it("ReedweaverBaseStakesPiercedRow", () => {
    const { rerender } = render(<ReedweaverBaseStakesPiercedRow />);
    expect(screen.getByText("Not pierced")).toBeTruthy();
    rerender(<ReedweaverBaseStakesPiercedRow pierced />);
    expect(screen.getByText("Pierced")).toBeTruthy();
  });
  it("ReedweaverUprightsBentRow", () => {
    const { rerender } = render(<ReedweaverUprightsBentRow />);
    expect(screen.getByText("Not bent")).toBeTruthy();
    rerender(<ReedweaverUprightsBentRow bent />);
    expect(screen.getByText("Bent")).toBeTruthy();
  });
  it("ReedweaverRandingRowsWovenRow", () => {
    const { rerender } = render(<ReedweaverRandingRowsWovenRow />);
    expect(screen.getByText("Not woven")).toBeTruthy();
    rerender(<ReedweaverRandingRowsWovenRow woven />);
    expect(screen.getByText("Woven")).toBeTruthy();
  });
  it("ReedweaverHandlesBoundRow", () => {
    const { rerender } = render(<ReedweaverHandlesBoundRow />);
    expect(screen.getByText("Not bound")).toBeTruthy();
    rerender(<ReedweaverHandlesBoundRow bound />);
    expect(screen.getByText("Bound")).toBeTruthy();
  });
  it("ReedweaverRimsLashedRow", () => {
    const { rerender } = render(<ReedweaverRimsLashedRow />);
    expect(screen.getByText("Not lashed")).toBeTruthy();
    rerender(<ReedweaverRimsLashedRow lashed />);
    expect(screen.getByText("Lashed")).toBeTruthy();
  });
  it("ReedweaverChairSeatCanedRow", () => {
    const { rerender } = render(<ReedweaverChairSeatCanedRow />);
    expect(screen.getByText("Not caned")).toBeTruthy();
    rerender(<ReedweaverChairSeatCanedRow caned />);
    expect(screen.getByText("Caned")).toBeTruthy();
  });
  it("ReedweaverBasketBasesSquaredRow", () => {
    const { rerender } = render(<ReedweaverBasketBasesSquaredRow />);
    expect(screen.getByText("Not squared")).toBeTruthy();
    rerender(<ReedweaverBasketBasesSquaredRow squared />);
    expect(screen.getByText("Squared")).toBeTruthy();
  });
  it("ReedweaverBinderCaneSplitRow", () => {
    const { rerender } = render(<ReedweaverBinderCaneSplitRow />);
    expect(screen.getByText("Not split")).toBeTruthy();
    rerender(<ReedweaverBinderCaneSplitRow split />);
    expect(screen.getByText("Split")).toBeTruthy();
  });
  it("ReedweaverSoakTroughCoveredRow", () => {
    const { rerender } = render(<ReedweaverSoakTroughCoveredRow />);
    expect(screen.getByText("Not covered")).toBeTruthy();
    rerender(<ReedweaverSoakTroughCoveredRow covered />);
    expect(screen.getByText("Covered")).toBeTruthy();
  });
  it("ReedweaverOrderBookEnteredRow", () => {
    const { rerender } = render(<ReedweaverOrderBookEnteredRow />);
    expect(screen.getByText("Not entered")).toBeTruthy();
    rerender(<ReedweaverOrderBookEnteredRow entered />);
    expect(screen.getByText("Entered")).toBeTruthy();
  });
});
