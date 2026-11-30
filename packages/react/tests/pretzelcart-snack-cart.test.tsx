import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PretzelcartWarmerSwitchedRow } from "../src/components/pretzelcart-warmer-switched-row";
import { PretzelcartPretzelsRackedRow } from "../src/components/pretzelcart-pretzels-racked-row";
import { PretzelcartSaltTinFilledRow } from "../src/components/pretzelcart-salt-tin-filled-row";
import { PretzelcartMustardPotsLaidRow } from "../src/components/pretzelcart-mustard-pots-laid-row";
import { PretzelcartTongsHungRow } from "../src/components/pretzelcart-tongs-hung-row";
import { PretzelcartWaxSleevesStockedRow } from "../src/components/pretzelcart-wax-sleeves-stocked-row";
import { PretzelcartGasHoseCheckedRow } from "../src/components/pretzelcart-gas-hose-checked-row";
import { PretzelcartSanitiserPumpFilledRow } from "../src/components/pretzelcart-sanitiser-pump-filled-row";
import { PretzelcartWheelsChockedRow } from "../src/components/pretzelcart-wheels-chocked-row";
import { PretzelcartMenuBoardClippedRow } from "../src/components/pretzelcart-menu-board-clipped-row";
import { PretzelcartCartLightsSwitchedRow } from "../src/components/pretzelcart-cart-lights-switched-row";
import { PretzelcartBinLinerFittedRow } from "../src/components/pretzelcart-bin-liner-fitted-row";

describe("windscreen repair workshop desk", () => {
  it("PretzelcartWarmerSwitchedRow", () => {
    const { rerender } = render(<PretzelcartWarmerSwitchedRow />);
    expect(screen.getByText("Not switched on")).toBeTruthy();
    rerender(<PretzelcartWarmerSwitchedRow switched />);
    expect(screen.getByText("Switched on")).toBeTruthy();
  });
  it("PretzelcartPretzelsRackedRow", () => {
    const { rerender } = render(<PretzelcartPretzelsRackedRow />);
    expect(screen.getByText("Not racked")).toBeTruthy();
    rerender(<PretzelcartPretzelsRackedRow racked />);
    expect(screen.getByText("Racked")).toBeTruthy();
  });
  it("PretzelcartSaltTinFilledRow", () => {
    const { rerender } = render(<PretzelcartSaltTinFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<PretzelcartSaltTinFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("PretzelcartMustardPotsLaidRow", () => {
    const { rerender } = render(<PretzelcartMustardPotsLaidRow />);
    expect(screen.getByText("Not laid out")).toBeTruthy();
    rerender(<PretzelcartMustardPotsLaidRow laid />);
    expect(screen.getByText("Laid out")).toBeTruthy();
  });
  it("PretzelcartTongsHungRow", () => {
    const { rerender } = render(<PretzelcartTongsHungRow />);
    expect(screen.getByText("Not hung")).toBeTruthy();
    rerender(<PretzelcartTongsHungRow hung />);
    expect(screen.getByText("Hung")).toBeTruthy();
  });
  it("PretzelcartWaxSleevesStockedRow", () => {
    const { rerender } = render(<PretzelcartWaxSleevesStockedRow />);
    expect(screen.getByText("Not stocked")).toBeTruthy();
    rerender(<PretzelcartWaxSleevesStockedRow stocked />);
    expect(screen.getByText("Stocked")).toBeTruthy();
  });
  it("PretzelcartGasHoseCheckedRow", () => {
    const { rerender } = render(<PretzelcartGasHoseCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<PretzelcartGasHoseCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("PretzelcartSanitiserPumpFilledRow", () => {
    const { rerender } = render(<PretzelcartSanitiserPumpFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<PretzelcartSanitiserPumpFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("PretzelcartWheelsChockedRow", () => {
    const { rerender } = render(<PretzelcartWheelsChockedRow />);
    expect(screen.getByText("Not chocked")).toBeTruthy();
    rerender(<PretzelcartWheelsChockedRow chocked />);
    expect(screen.getByText("Chocked")).toBeTruthy();
  });
  it("PretzelcartMenuBoardClippedRow", () => {
    const { rerender } = render(<PretzelcartMenuBoardClippedRow />);
    expect(screen.getByText("Not clipped")).toBeTruthy();
    rerender(<PretzelcartMenuBoardClippedRow clipped />);
    expect(screen.getByText("Clipped")).toBeTruthy();
  });
  it("PretzelcartCartLightsSwitchedRow", () => {
    const { rerender } = render(<PretzelcartCartLightsSwitchedRow />);
    expect(screen.getByText("Not switched on")).toBeTruthy();
    rerender(<PretzelcartCartLightsSwitchedRow switched />);
    expect(screen.getByText("Switched on")).toBeTruthy();
  });
  it("PretzelcartBinLinerFittedRow", () => {
    const { rerender } = render(<PretzelcartBinLinerFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<PretzelcartBinLinerFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
});
