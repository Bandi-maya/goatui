import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { FerryboothSailingRow, FerryboothFootFareRow, FerryboothCarDeckRow, FerryboothCabinRow, FerryboothLifejacketRow, FerryboothCrossingRow, FerryboothConcessionRow, FerryboothDockBayRow, FerryboothPeakSurchargeRow, FerryboothStrollerRow, FerryboothReturnLegRow, FerryboothCounterRow } from "../src";

describe("ferrybooth rows", () => {
  it("FerryboothSailingRow says Sailing or Not sailing", () => {
    const { rerender } = render(<FerryboothSailingRow departure="10:15 crossing" sailing />);
    expect(screen.getByText("10:15 crossing")).toBeInTheDocument();
    expect(screen.getByText("Sailing")).toBeInTheDocument();
    rerender(<FerryboothSailingRow departure="Evening crossing" sailing={false} />);
    expect(screen.getByText("Evening crossing")).toBeInTheDocument();
    expect(screen.getByText("Not sailing")).toBeInTheDocument();
  });
  it("FerryboothFootFareRow says Paid or Unpaid", () => {
    const { rerender } = render(<FerryboothFootFareRow fare="Adult foot fare" paid />);
    expect(screen.getByText("Adult foot fare")).toBeInTheDocument();
    expect(screen.getByText("Paid")).toBeInTheDocument();
    rerender(<FerryboothFootFareRow fare="Child foot fare" paid={false} />);
    expect(screen.getByText("Child foot fare")).toBeInTheDocument();
    expect(screen.getByText("Unpaid")).toBeInTheDocument();
  });
  it("FerryboothCarDeckRow says Loaded or Not loaded", () => {
    const { rerender } = render(<FerryboothCarDeckRow deck="Lower deck, row 4" loaded />);
    expect(screen.getByText("Lower deck, row 4")).toBeInTheDocument();
    expect(screen.getByText("Loaded")).toBeInTheDocument();
    rerender(<FerryboothCarDeckRow deck="Upper deck, row 1" loaded={false} />);
    expect(screen.getByText("Upper deck, row 1")).toBeInTheDocument();
    expect(screen.getByText("Not loaded")).toBeInTheDocument();
  });
  it("FerryboothCabinRow says Assigned or Unassigned", () => {
    const { rerender } = render(<FerryboothCabinRow cabin="Cabin 12" assigned />);
    expect(screen.getByText("Cabin 12")).toBeInTheDocument();
    expect(screen.getByText("Assigned")).toBeInTheDocument();
    rerender(<FerryboothCabinRow cabin="Cabin 14" assigned={false} />);
    expect(screen.getByText("Cabin 14")).toBeInTheDocument();
    expect(screen.getByText("Unassigned")).toBeInTheDocument();
  });
  it("FerryboothLifejacketRow says Counted or Not counted", () => {
    const { rerender } = render(<FerryboothLifejacketRow lifejackets="Adult lifejackets" counted />);
    expect(screen.getByText("Adult lifejackets")).toBeInTheDocument();
    expect(screen.getByText("Counted")).toBeInTheDocument();
    rerender(<FerryboothLifejacketRow lifejackets="Child lifejackets" counted={false} />);
    expect(screen.getByText("Child lifejackets")).toBeInTheDocument();
    expect(screen.getByText("Not counted")).toBeInTheDocument();
  });
  it("FerryboothCrossingRow says Open or Closed", () => {
    const { rerender } = render(<FerryboothCrossingRow crossing="North crossing" open />);
    expect(screen.getByText("North crossing")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
    rerender(<FerryboothCrossingRow crossing="South crossing" open={false} />);
    expect(screen.getByText("South crossing")).toBeInTheDocument();
    expect(screen.getByText("Closed")).toBeInTheDocument();
  });
  it("FerryboothConcessionRow says Applied or Not applied", () => {
    const { rerender } = render(<FerryboothConcessionRow concession="Student concession" applied />);
    expect(screen.getByText("Student concession")).toBeInTheDocument();
    expect(screen.getByText("Applied")).toBeInTheDocument();
    rerender(<FerryboothConcessionRow concession="Senior concession" applied={false} />);
    expect(screen.getByText("Senior concession")).toBeInTheDocument();
    expect(screen.getByText("Not applied")).toBeInTheDocument();
  });
  it("FerryboothDockBayRow says Berthed or Not berthed", () => {
    const { rerender } = render(<FerryboothDockBayRow bay="Bay 2" berthed />);
    expect(screen.getByText("Bay 2")).toBeInTheDocument();
    expect(screen.getByText("Berthed")).toBeInTheDocument();
    rerender(<FerryboothDockBayRow bay="Bay 3" berthed={false} />);
    expect(screen.getByText("Bay 3")).toBeInTheDocument();
    expect(screen.getByText("Not berthed")).toBeInTheDocument();
  });
  it("FerryboothPeakSurchargeRow says Charged or Not charged", () => {
    const { rerender } = render(<FerryboothPeakSurchargeRow surcharge="Peak surcharge" charged />);
    expect(screen.getByText("Peak surcharge")).toBeInTheDocument();
    expect(screen.getByText("Charged")).toBeInTheDocument();
    rerender(<FerryboothPeakSurchargeRow surcharge="Holiday surcharge" charged={false} />);
    expect(screen.getByText("Holiday surcharge")).toBeInTheDocument();
    expect(screen.getByText("Not charged")).toBeInTheDocument();
  });
  it("FerryboothStrollerRow says Allowed or Not allowed", () => {
    const { rerender } = render(<FerryboothStrollerRow stroller="Folded stroller" allowed />);
    expect(screen.getByText("Folded stroller")).toBeInTheDocument();
    expect(screen.getByText("Allowed")).toBeInTheDocument();
    rerender(<FerryboothStrollerRow stroller="Open stroller" allowed={false} />);
    expect(screen.getByText("Open stroller")).toBeInTheDocument();
    expect(screen.getByText("Not allowed")).toBeInTheDocument();
  });
  it("FerryboothReturnLegRow says Booked or Not booked", () => {
    const { rerender } = render(<FerryboothReturnLegRow leg="Return at 17:40" booked />);
    expect(screen.getByText("Return at 17:40")).toBeInTheDocument();
    expect(screen.getByText("Booked")).toBeInTheDocument();
    rerender(<FerryboothReturnLegRow leg="Return at 19:00" booked={false} />);
    expect(screen.getByText("Return at 19:00")).toBeInTheDocument();
    expect(screen.getByText("Not booked")).toBeInTheDocument();
  });
  it("FerryboothCounterRow says Staffed or Unstaffed", () => {
    const { rerender } = render(<FerryboothCounterRow counter="Counter 1" staffed />);
    expect(screen.getByText("Counter 1")).toBeInTheDocument();
    expect(screen.getByText("Staffed")).toBeInTheDocument();
    rerender(<FerryboothCounterRow counter="Counter 2" staffed={false} />);
    expect(screen.getByText("Counter 2")).toBeInTheDocument();
    expect(screen.getByText("Unstaffed")).toBeInTheDocument();
  });
});
