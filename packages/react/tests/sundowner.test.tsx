import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SundownerGriddleTopRow, SundownerFryerBasketRow, SundownerHoodFilterRow, SundownerKetchupBottleRow, SundownerPieCaseRow, SundownerTicketRailRow, SundownerBunDrawerRow, SundownerSaltShakerRow, SundownerMenuBoardRow, SundownerBoothSeatRow, SundownerNeonSignRow, SundownerWalkInDoorRow } from "../src";

describe("sundowner rows", () => {
  it("SundownerGriddleTopRow says Scraped or Not scraped", () => {
    const { rerender } = render(<SundownerGriddleTopRow griddle="Griddle by the window" scraped />);
    expect(screen.getByText("Griddle by the window")).toBeInTheDocument();
    expect(screen.getByText("Scraped")).toBeInTheDocument();
    rerender(<SundownerGriddleTopRow griddle="Griddle by the pass" scraped={false} />);
    expect(screen.getByText("Griddle by the pass")).toBeInTheDocument();
    expect(screen.getByText("Not scraped")).toBeInTheDocument();
  });
  it("SundownerFryerBasketRow says Drained or Full", () => {
    const { rerender } = render(<SundownerFryerBasketRow basket="Basket in fryer one" drained />);
    expect(screen.getByText("Basket in fryer one")).toBeInTheDocument();
    expect(screen.getByText("Drained")).toBeInTheDocument();
    rerender(<SundownerFryerBasketRow basket="Basket in fryer two" drained={false} />);
    expect(screen.getByText("Basket in fryer two")).toBeInTheDocument();
    expect(screen.getByText("Full")).toBeInTheDocument();
  });
  it("SundownerHoodFilterRow says Swapped or Not swapped", () => {
    const { rerender } = render(<SundownerHoodFilterRow filter="Filter over the griddle" swapped />);
    expect(screen.getByText("Filter over the griddle")).toBeInTheDocument();
    expect(screen.getByText("Swapped")).toBeInTheDocument();
    rerender(<SundownerHoodFilterRow filter="Filter over the fryers" swapped={false} />);
    expect(screen.getByText("Filter over the fryers")).toBeInTheDocument();
    expect(screen.getByText("Not swapped")).toBeInTheDocument();
  });
  it("SundownerKetchupBottleRow says Refilled or Low", () => {
    const { rerender } = render(<SundownerKetchupBottleRow ketchup="Bottle on the counter" refilled />);
    expect(screen.getByText("Bottle on the counter")).toBeInTheDocument();
    expect(screen.getByText("Refilled")).toBeInTheDocument();
    rerender(<SundownerKetchupBottleRow ketchup="Bottle on the pass" refilled={false} />);
    expect(screen.getByText("Bottle on the pass")).toBeInTheDocument();
    expect(screen.getByText("Low")).toBeInTheDocument();
  });
  it("SundownerPieCaseRow says Lidded or Open", () => {
    const { rerender } = render(<SundownerPieCaseRow pies="Case of apple pies" lidded />);
    expect(screen.getByText("Case of apple pies")).toBeInTheDocument();
    expect(screen.getByText("Lidded")).toBeInTheDocument();
    rerender(<SundownerPieCaseRow pies="Case of pecan pies" lidded={false} />);
    expect(screen.getByText("Case of pecan pies")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
  });
  it("SundownerTicketRailRow says Cleared or Waiting", () => {
    const { rerender } = render(<SundownerTicketRailRow rail="Rail above the griddle" cleared />);
    expect(screen.getByText("Rail above the griddle")).toBeInTheDocument();
    expect(screen.getByText("Cleared")).toBeInTheDocument();
    rerender(<SundownerTicketRailRow rail="Rail above the fryers" cleared={false} />);
    expect(screen.getByText("Rail above the fryers")).toBeInTheDocument();
    expect(screen.getByText("Waiting")).toBeInTheDocument();
  });
  it("SundownerBunDrawerRow says Warmed or Cooled", () => {
    const { rerender } = render(<SundownerBunDrawerRow drawer="Drawer of burger buns" warmed />);
    expect(screen.getByText("Drawer of burger buns")).toBeInTheDocument();
    expect(screen.getByText("Warmed")).toBeInTheDocument();
    rerender(<SundownerBunDrawerRow drawer="Drawer of dinner rolls" warmed={false} />);
    expect(screen.getByText("Drawer of dinner rolls")).toBeInTheDocument();
    expect(screen.getByText("Cooled")).toBeInTheDocument();
  });
  it("SundownerSaltShakerRow says Filled or Empty", () => {
    const { rerender } = render(<SundownerSaltShakerRow shaker="Shaker at booth one" filled />);
    expect(screen.getByText("Shaker at booth one")).toBeInTheDocument();
    expect(screen.getByText("Filled")).toBeInTheDocument();
    rerender(<SundownerSaltShakerRow shaker="Shaker at booth two" filled={false} />);
    expect(screen.getByText("Shaker at booth two")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("SundownerMenuBoardRow says Current or Outdated", () => {
    const { rerender } = render(<SundownerMenuBoardRow menu="Board above the till" current />);
    expect(screen.getByText("Board above the till")).toBeInTheDocument();
    expect(screen.getByText("Current")).toBeInTheDocument();
    rerender(<SundownerMenuBoardRow menu="Board by the door" current={false} />);
    expect(screen.getByText("Board by the door")).toBeInTheDocument();
    expect(screen.getByText("Outdated")).toBeInTheDocument();
  });
  it("SundownerBoothSeatRow says Wiped or Not wiped", () => {
    const { rerender } = render(<SundownerBoothSeatRow seat="Seat in the corner booth" wiped />);
    expect(screen.getByText("Seat in the corner booth")).toBeInTheDocument();
    expect(screen.getByText("Wiped")).toBeInTheDocument();
    rerender(<SundownerBoothSeatRow seat="Seat in the window booth" wiped={false} />);
    expect(screen.getByText("Seat in the window booth")).toBeInTheDocument();
    expect(screen.getByText("Not wiped")).toBeInTheDocument();
  });
  it("SundownerNeonSignRow says Glowing or Dark", () => {
    const { rerender } = render(<SundownerNeonSignRow neon="Sign over the entrance" glowing />);
    expect(screen.getByText("Sign over the entrance")).toBeInTheDocument();
    expect(screen.getByText("Glowing")).toBeInTheDocument();
    rerender(<SundownerNeonSignRow neon="Sign on the roof" glowing={false} />);
    expect(screen.getByText("Sign on the roof")).toBeInTheDocument();
    expect(screen.getByText("Dark")).toBeInTheDocument();
  });
  it("SundownerWalkInDoorRow says Shut or Ajar", () => {
    const { rerender } = render(<SundownerWalkInDoorRow door="Door of the cold room" shut />);
    expect(screen.getByText("Door of the cold room")).toBeInTheDocument();
    expect(screen.getByText("Shut")).toBeInTheDocument();
    rerender(<SundownerWalkInDoorRow door="Door of the dry store" shut={false} />);
    expect(screen.getByText("Door of the dry store")).toBeInTheDocument();
    expect(screen.getByText("Ajar")).toBeInTheDocument();
  });
});
