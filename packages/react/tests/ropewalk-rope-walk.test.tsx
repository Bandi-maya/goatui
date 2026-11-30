import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RopewalkHempFibresCombedRow } from "../src/components/ropewalk-hemp-fibres-combed-row";
import { RopewalkYarnsSpunRow } from "../src/components/ropewalk-yarns-spun-row";
import { RopewalkYarnsHookedUpRow } from "../src/components/ropewalk-yarns-hooked-up-row";
import { RopewalkStrandsClosedRow } from "../src/components/ropewalk-strands-closed-row";
import { RopewalkTopCartSetRow } from "../src/components/ropewalk-top-cart-set-row";
import { RopewalkTarBathWarmedRow } from "../src/components/ropewalk-tar-bath-warmed-row";
import { RopewalkHeavyLinesTarredRow } from "../src/components/ropewalk-heavy-lines-tarred-row";
import { RopewalkWalkLengthPacedOutRow } from "../src/components/ropewalk-walk-length-paced-out-row";
import { RopewalkSplicesWhippedRow } from "../src/components/ropewalk-splices-whipped-row";
import { RopewalkSpinnerWheelOiledRow } from "../src/components/ropewalk-spinner-wheel-oiled-row";
import { RopewalkTarFireWatchedRow } from "../src/components/ropewalk-tar-fire-watched-row";
import { RopewalkCustomerOrderLoggedRow } from "../src/components/ropewalk-customer-order-logged-row";

describe("ropewalk rope walk", () => {
  it("RopewalkHempFibresCombedRow", () => {
    const { rerender } = render(<RopewalkHempFibresCombedRow />);
    expect(screen.getByText("Not combed")).toBeTruthy();
    rerender(<RopewalkHempFibresCombedRow combed />);
    expect(screen.getByText("Combed")).toBeTruthy();
  });
  it("RopewalkYarnsSpunRow", () => {
    const { rerender } = render(<RopewalkYarnsSpunRow />);
    expect(screen.getByText("Not spun")).toBeTruthy();
    rerender(<RopewalkYarnsSpunRow spun />);
    expect(screen.getByText("Spun")).toBeTruthy();
  });
  it("RopewalkYarnsHookedUpRow", () => {
    const { rerender } = render(<RopewalkYarnsHookedUpRow />);
    expect(screen.getByText("Not hooked up")).toBeTruthy();
    rerender(<RopewalkYarnsHookedUpRow hooked />);
    expect(screen.getByText("Hooked up")).toBeTruthy();
  });
  it("RopewalkStrandsClosedRow", () => {
    const { rerender } = render(<RopewalkStrandsClosedRow />);
    expect(screen.getByText("Not closed")).toBeTruthy();
    rerender(<RopewalkStrandsClosedRow closed />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("RopewalkTopCartSetRow", () => {
    const { rerender } = render(<RopewalkTopCartSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<RopewalkTopCartSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("RopewalkTarBathWarmedRow", () => {
    const { rerender } = render(<RopewalkTarBathWarmedRow />);
    expect(screen.getByText("Not warmed")).toBeTruthy();
    rerender(<RopewalkTarBathWarmedRow warmed />);
    expect(screen.getByText("Warmed")).toBeTruthy();
  });
  it("RopewalkHeavyLinesTarredRow", () => {
    const { rerender } = render(<RopewalkHeavyLinesTarredRow />);
    expect(screen.getByText("Not tarred")).toBeTruthy();
    rerender(<RopewalkHeavyLinesTarredRow tarred />);
    expect(screen.getByText("Tarred")).toBeTruthy();
  });
  it("RopewalkWalkLengthPacedOutRow", () => {
    const { rerender } = render(<RopewalkWalkLengthPacedOutRow />);
    expect(screen.getByText("Not paced out")).toBeTruthy();
    rerender(<RopewalkWalkLengthPacedOutRow paced />);
    expect(screen.getByText("Paced out")).toBeTruthy();
  });
  it("RopewalkSplicesWhippedRow", () => {
    const { rerender } = render(<RopewalkSplicesWhippedRow />);
    expect(screen.getByText("Not whipped")).toBeTruthy();
    rerender(<RopewalkSplicesWhippedRow whipped />);
    expect(screen.getByText("Whipped")).toBeTruthy();
  });
  it("RopewalkSpinnerWheelOiledRow", () => {
    const { rerender } = render(<RopewalkSpinnerWheelOiledRow />);
    expect(screen.getByText("Not oiled")).toBeTruthy();
    rerender(<RopewalkSpinnerWheelOiledRow oiled />);
    expect(screen.getByText("Oiled")).toBeTruthy();
  });
  it("RopewalkTarFireWatchedRow", () => {
    const { rerender } = render(<RopewalkTarFireWatchedRow />);
    expect(screen.getByText("Not watched")).toBeTruthy();
    rerender(<RopewalkTarFireWatchedRow watched />);
    expect(screen.getByText("Watched")).toBeTruthy();
  });
  it("RopewalkCustomerOrderLoggedRow", () => {
    const { rerender } = render(<RopewalkCustomerOrderLoggedRow />);
    expect(screen.getByText("Not logged")).toBeTruthy();
    rerender(<RopewalkCustomerOrderLoggedRow logged />);
    expect(screen.getByText("Logged")).toBeTruthy();
  });
});
