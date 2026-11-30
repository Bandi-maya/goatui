import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { FrontdeskRegistrationCardRow, FrontdeskKeycardRow, FrontdeskRoomReadyRow, FrontdeskBreakfastRow, FrontdeskWakeCallRow, FrontdeskInvoiceCopyRow, FrontdeskLuggageHoldRow, FrontdeskTaxExemptRow, FrontdeskConnectingRoomRow, FrontdeskPillowRow, FrontdeskMinibarRow, FrontdeskGuestNoteRow } from "../src";

describe("frontdesk rows", () => {
  it("FrontdeskRegistrationCardRow says Signed or Unsigned", () => {
    const { rerender } = render(<FrontdeskRegistrationCardRow registration="Card for room 204" signed />);
    expect(screen.getByText("Card for room 204")).toBeInTheDocument();
    expect(screen.getByText("Signed")).toBeInTheDocument();
    rerender(<FrontdeskRegistrationCardRow registration="Card for room 311" signed={false} />);
    expect(screen.getByText("Card for room 311")).toBeInTheDocument();
    expect(screen.getByText("Unsigned")).toBeInTheDocument();
  });
  it("FrontdeskKeycardRow says Encoded or Not encoded", () => {
    const { rerender } = render(<FrontdeskKeycardRow keycard="Two keycards, room 204" encoded />);
    expect(screen.getByText("Two keycards, room 204")).toBeInTheDocument();
    expect(screen.getByText("Encoded")).toBeInTheDocument();
    rerender(<FrontdeskKeycardRow keycard="One keycard, room 311" encoded={false} />);
    expect(screen.getByText("One keycard, room 311")).toBeInTheDocument();
    expect(screen.getByText("Not encoded")).toBeInTheDocument();
  });
  it("FrontdeskRoomReadyRow says Ready or Not ready", () => {
    const { rerender } = render(<FrontdeskRoomReadyRow room="Room 204, floor 2" ready />);
    expect(screen.getByText("Room 204, floor 2")).toBeInTheDocument();
    expect(screen.getByText("Ready")).toBeInTheDocument();
    rerender(<FrontdeskRoomReadyRow room="Room 311, floor 3" ready={false} />);
    expect(screen.getByText("Room 311, floor 3")).toBeInTheDocument();
    expect(screen.getByText("Not ready")).toBeInTheDocument();
  });
  it("FrontdeskBreakfastRow says Included or Not included", () => {
    const { rerender } = render(<FrontdeskBreakfastRow breakfast="Breakfast for two" included />);
    expect(screen.getByText("Breakfast for two")).toBeInTheDocument();
    expect(screen.getByText("Included")).toBeInTheDocument();
    rerender(<FrontdeskBreakfastRow breakfast="Breakfast for one" included={false} />);
    expect(screen.getByText("Breakfast for one")).toBeInTheDocument();
    expect(screen.getByText("Not included")).toBeInTheDocument();
  });
  it("FrontdeskWakeCallRow says Scheduled or Not scheduled", () => {
    const { rerender } = render(<FrontdeskWakeCallRow wake="Wake call 06:30" scheduled />);
    expect(screen.getByText("Wake call 06:30")).toBeInTheDocument();
    expect(screen.getByText("Scheduled")).toBeInTheDocument();
    rerender(<FrontdeskWakeCallRow wake="Wake call 07:15" scheduled={false} />);
    expect(screen.getByText("Wake call 07:15")).toBeInTheDocument();
    expect(screen.getByText("Not scheduled")).toBeInTheDocument();
  });
  it("FrontdeskInvoiceCopyRow says Printed or Not printed", () => {
    const { rerender } = render(<FrontdeskInvoiceCopyRow invoice="Invoice for room 204" printed />);
    expect(screen.getByText("Invoice for room 204")).toBeInTheDocument();
    expect(screen.getByText("Printed")).toBeInTheDocument();
    rerender(<FrontdeskInvoiceCopyRow invoice="Invoice for room 311" printed={false} />);
    expect(screen.getByText("Invoice for room 311")).toBeInTheDocument();
    expect(screen.getByText("Not printed")).toBeInTheDocument();
  });
  it("FrontdeskLuggageHoldRow says Held or Not held", () => {
    const { rerender } = render(<FrontdeskLuggageHoldRow luggage="Two bags, tag 41" held />);
    expect(screen.getByText("Two bags, tag 41")).toBeInTheDocument();
    expect(screen.getByText("Held")).toBeInTheDocument();
    rerender(<FrontdeskLuggageHoldRow luggage="One bag, tag 42" held={false} />);
    expect(screen.getByText("One bag, tag 42")).toBeInTheDocument();
    expect(screen.getByText("Not held")).toBeInTheDocument();
  });
  it("FrontdeskTaxExemptRow says Verified or Not verified", () => {
    const { rerender } = render(<FrontdeskTaxExemptRow tax="Tax form A" verified />);
    expect(screen.getByText("Tax form A")).toBeInTheDocument();
    expect(screen.getByText("Verified")).toBeInTheDocument();
    rerender(<FrontdeskTaxExemptRow tax="Tax form B" verified={false} />);
    expect(screen.getByText("Tax form B")).toBeInTheDocument();
    expect(screen.getByText("Not verified")).toBeInTheDocument();
  });
  it("FrontdeskConnectingRoomRow says Requested or Not requested", () => {
    const { rerender } = render(<FrontdeskConnectingRoomRow connecting="Rooms 204 and 206" requested />);
    expect(screen.getByText("Rooms 204 and 206")).toBeInTheDocument();
    expect(screen.getByText("Requested")).toBeInTheDocument();
    rerender(<FrontdeskConnectingRoomRow connecting="Rooms 311 and 313" requested={false} />);
    expect(screen.getByText("Rooms 311 and 313")).toBeInTheDocument();
    expect(screen.getByText("Not requested")).toBeInTheDocument();
  });
  it("FrontdeskPillowRow says Supplied or Not supplied", () => {
    const { rerender } = render(<FrontdeskPillowRow pillow="Extra firm pillow" supplied />);
    expect(screen.getByText("Extra firm pillow")).toBeInTheDocument();
    expect(screen.getByText("Supplied")).toBeInTheDocument();
    rerender(<FrontdeskPillowRow pillow="Soft pillow" supplied={false} />);
    expect(screen.getByText("Soft pillow")).toBeInTheDocument();
    expect(screen.getByText("Not supplied")).toBeInTheDocument();
  });
  it("FrontdeskMinibarRow says Stocked or Not stocked", () => {
    const { rerender } = render(<FrontdeskMinibarRow minibar="Minibar, room 204" stocked />);
    expect(screen.getByText("Minibar, room 204")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<FrontdeskMinibarRow minibar="Minibar, room 311" stocked={false} />);
    expect(screen.getByText("Minibar, room 311")).toBeInTheDocument();
    expect(screen.getByText("Not stocked")).toBeInTheDocument();
  });
  it("FrontdeskGuestNoteRow says Read or Unread", () => {
    const { rerender } = render(<FrontdeskGuestNoteRow note="Note about quiet floor" read />);
    expect(screen.getByText("Note about quiet floor")).toBeInTheDocument();
    expect(screen.getByText("Read")).toBeInTheDocument();
    rerender(<FrontdeskGuestNoteRow note="Note about late arrival" read={false} />);
    expect(screen.getByText("Note about late arrival")).toBeInTheDocument();
    expect(screen.getByText("Unread")).toBeInTheDocument();
  });
});
