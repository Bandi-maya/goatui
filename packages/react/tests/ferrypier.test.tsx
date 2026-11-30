import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { FerrypierGangwayRow, FerrypierMooringLineRow, FerrypierFenderRow, FerrypierLuggageTrolleyRow, FerrypierLitterBinRow, FerrypierTimetableCaseRow, FerrypierWaitingShelterRow, FerrypierTicketMachineRow, FerrypierCounterClickerRow, FerrypierBenchSlatRow, FerrypierHandrailRow, FerrypierPontoonDeckRow } from "../src";

describe("ferrypier rows", () => {
  it("FerrypierGangwayRow says Lowered or Raised", () => {
    const { rerender } = render(<FerrypierGangwayRow gangway="Gangway at the upstream stage" lowered />);
    expect(screen.getByText("Gangway at the upstream stage")).toBeInTheDocument();
    expect(screen.getByText("Lowered")).toBeInTheDocument();
    rerender(<FerrypierGangwayRow gangway="Gangway at the downstream stage" lowered={false} />);
    expect(screen.getByText("Gangway at the downstream stage")).toBeInTheDocument();
    expect(screen.getByText("Raised")).toBeInTheDocument();
  });
  it("FerrypierMooringLineRow says Made fast or Slack", () => {
    const { rerender } = render(<FerrypierMooringLineRow line="Line at the bow post" madeFast />);
    expect(screen.getByText("Line at the bow post")).toBeInTheDocument();
    expect(screen.getByText("Made fast")).toBeInTheDocument();
    rerender(<FerrypierMooringLineRow line="Line at the stern post" madeFast={false} />);
    expect(screen.getByText("Line at the stern post")).toBeInTheDocument();
    expect(screen.getByText("Slack")).toBeInTheDocument();
  });
  it("FerrypierFenderRow says Fitted or Worn", () => {
    const { rerender } = render(<FerrypierFenderRow fender="Fender on the east side" fitted />);
    expect(screen.getByText("Fender on the east side")).toBeInTheDocument();
    expect(screen.getByText("Fitted")).toBeInTheDocument();
    rerender(<FerrypierFenderRow fender="Fender on the west side" fitted={false} />);
    expect(screen.getByText("Fender on the west side")).toBeInTheDocument();
    expect(screen.getByText("Worn")).toBeInTheDocument();
  });
  it("FerrypierLuggageTrolleyRow says Parked or Stray", () => {
    const { rerender } = render(<FerrypierLuggageTrolleyRow trolley="Trolley by the ticket machine" parked />);
    expect(screen.getByText("Trolley by the ticket machine")).toBeInTheDocument();
    expect(screen.getByText("Parked")).toBeInTheDocument();
    rerender(<FerrypierLuggageTrolleyRow trolley="Trolley by the ramp" parked={false} />);
    expect(screen.getByText("Trolley by the ramp")).toBeInTheDocument();
    expect(screen.getByText("Stray")).toBeInTheDocument();
  });
  it("FerrypierLitterBinRow says Emptied or Overflowing", () => {
    const { rerender } = render(<FerrypierLitterBinRow bin="Bin by the shelter" emptied />);
    expect(screen.getByText("Bin by the shelter")).toBeInTheDocument();
    expect(screen.getByText("Emptied")).toBeInTheDocument();
    rerender(<FerrypierLitterBinRow bin="Bin by the gate" emptied={false} />);
    expect(screen.getByText("Bin by the gate")).toBeInTheDocument();
    expect(screen.getByText("Overflowing")).toBeInTheDocument();
  });
  it("FerrypierTimetableCaseRow says Updated or Out of date", () => {
    const { rerender } = render(<FerrypierTimetableCaseRow timetable="Case by the gate" updated />);
    expect(screen.getByText("Case by the gate")).toBeInTheDocument();
    expect(screen.getByText("Updated")).toBeInTheDocument();
    rerender(<FerrypierTimetableCaseRow timetable="Case by the ticket machine" updated={false} />);
    expect(screen.getByText("Case by the ticket machine")).toBeInTheDocument();
    expect(screen.getByText("Out of date")).toBeInTheDocument();
  });
  it("FerrypierWaitingShelterRow says Swept or Not swept", () => {
    const { rerender } = render(<FerrypierWaitingShelterRow shelter="Shelter on the stage" swept />);
    expect(screen.getByText("Shelter on the stage")).toBeInTheDocument();
    expect(screen.getByText("Swept")).toBeInTheDocument();
    rerender(<FerrypierWaitingShelterRow shelter="Shelter on the bank" swept={false} />);
    expect(screen.getByText("Shelter on the bank")).toBeInTheDocument();
    expect(screen.getByText("Not swept")).toBeInTheDocument();
  });
  it("FerrypierTicketMachineRow says Online or Offline", () => {
    const { rerender } = render(<FerrypierTicketMachineRow machine="Machine at the gate" online />);
    expect(screen.getByText("Machine at the gate")).toBeInTheDocument();
    expect(screen.getByText("Online")).toBeInTheDocument();
    rerender(<FerrypierTicketMachineRow machine="Machine at the shelter" online={false} />);
    expect(screen.getByText("Machine at the shelter")).toBeInTheDocument();
    expect(screen.getByText("Offline")).toBeInTheDocument();
  });
  it("FerrypierCounterClickerRow says Reset or Not reset", () => {
    const { rerender } = render(<FerrypierCounterClickerRow clicker="Clicker at the gate" reset />);
    expect(screen.getByText("Clicker at the gate")).toBeInTheDocument();
    expect(screen.getByText("Reset")).toBeInTheDocument();
    rerender(<FerrypierCounterClickerRow clicker="Clicker at the ramp" reset={false} />);
    expect(screen.getByText("Clicker at the ramp")).toBeInTheDocument();
    expect(screen.getByText("Not reset")).toBeInTheDocument();
  });
  it("FerrypierBenchSlatRow says Sound or Cracked", () => {
    const { rerender } = render(<FerrypierBenchSlatRow slat="Slat on the long bench" sound />);
    expect(screen.getByText("Slat on the long bench")).toBeInTheDocument();
    expect(screen.getByText("Sound")).toBeInTheDocument();
    rerender(<FerrypierBenchSlatRow slat="Slat on the short bench" sound={false} />);
    expect(screen.getByText("Slat on the short bench")).toBeInTheDocument();
    expect(screen.getByText("Cracked")).toBeInTheDocument();
  });
  it("FerrypierHandrailRow says Clear or Obstructed", () => {
    const { rerender } = render(<FerrypierHandrailRow rail="Rail on the ramp" clear />);
    expect(screen.getByText("Rail on the ramp")).toBeInTheDocument();
    expect(screen.getByText("Clear")).toBeInTheDocument();
    rerender(<FerrypierHandrailRow rail="Rail on the steps" clear={false} />);
    expect(screen.getByText("Rail on the steps")).toBeInTheDocument();
    expect(screen.getByText("Obstructed")).toBeInTheDocument();
  });
  it("FerrypierPontoonDeckRow says Hosed or Muddy", () => {
    const { rerender } = render(<FerrypierPontoonDeckRow deck="Deck at the first bay" hosed />);
    expect(screen.getByText("Deck at the first bay")).toBeInTheDocument();
    expect(screen.getByText("Hosed")).toBeInTheDocument();
    rerender(<FerrypierPontoonDeckRow deck="Deck at the second bay" hosed={false} />);
    expect(screen.getByText("Deck at the second bay")).toBeInTheDocument();
    expect(screen.getByText("Muddy")).toBeInTheDocument();
  });
});
