import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CoachbayLuggageHoldOpenedRow } from "../src/components/coachbay-luggage-hold-opened-row";
import { CoachbayRampLoweredRow } from "../src/components/coachbay-ramp-lowered-row";
import { CoachbayTachoCardInsertedRow } from "../src/components/coachbay-tacho-card-inserted-row";
import { CoachbayBayNumberDisplayedRow } from "../src/components/coachbay-bay-number-displayed-row";
import { CoachbayDestinationBlindSetRow } from "../src/components/coachbay-destination-blind-set-row";
import { CoachbayPassengerListPrintedRow } from "../src/components/coachbay-passenger-list-printed-row";
import { CoachbayHoldLoadedEvenlyRow } from "../src/components/coachbay-hold-loaded-evenly-row";
import { CoachbayOnboardToiletCheckedRow } from "../src/components/coachbay-onboard-toilet-checked-row";
import { CoachbayAisleClearedRow } from "../src/components/coachbay-aisle-cleared-row";
import { CoachbayWalkroundDoneRow } from "../src/components/coachbay-walkround-done-row";
import { CoachbayDoorsClosedConfirmedRow } from "../src/components/coachbay-doors-closed-confirmed-row";
import { CoachbayBayReleasedRow } from "../src/components/coachbay-bay-released-row";

describe("coach station departure bay desk", () => {
  it("CoachbayLuggageHoldOpenedRow", () => {
    const { rerender } = render(<CoachbayLuggageHoldOpenedRow />);
    expect(screen.getByText("Not opened")).toBeTruthy();
    rerender(<CoachbayLuggageHoldOpenedRow opened />);
    expect(screen.getByText("Opened")).toBeTruthy();
  });
  it("CoachbayRampLoweredRow", () => {
    const { rerender } = render(<CoachbayRampLoweredRow />);
    expect(screen.getByText("Not lowered")).toBeTruthy();
    rerender(<CoachbayRampLoweredRow lowered />);
    expect(screen.getByText("Lowered")).toBeTruthy();
  });
  it("CoachbayTachoCardInsertedRow", () => {
    const { rerender } = render(<CoachbayTachoCardInsertedRow />);
    expect(screen.getByText("Not inserted")).toBeTruthy();
    rerender(<CoachbayTachoCardInsertedRow inserted />);
    expect(screen.getByText("Inserted")).toBeTruthy();
  });
  it("CoachbayBayNumberDisplayedRow", () => {
    const { rerender } = render(<CoachbayBayNumberDisplayedRow />);
    expect(screen.getByText("Not displayed")).toBeTruthy();
    rerender(<CoachbayBayNumberDisplayedRow displayed />);
    expect(screen.getByText("Displayed")).toBeTruthy();
  });
  it("CoachbayDestinationBlindSetRow", () => {
    const { rerender } = render(<CoachbayDestinationBlindSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<CoachbayDestinationBlindSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("CoachbayPassengerListPrintedRow", () => {
    const { rerender } = render(<CoachbayPassengerListPrintedRow />);
    expect(screen.getByText("Not printed")).toBeTruthy();
    rerender(<CoachbayPassengerListPrintedRow printed />);
    expect(screen.getByText("Printed")).toBeTruthy();
  });
  it("CoachbayHoldLoadedEvenlyRow", () => {
    const { rerender } = render(<CoachbayHoldLoadedEvenlyRow />);
    expect(screen.getByText("Not loaded evenly")).toBeTruthy();
    rerender(<CoachbayHoldLoadedEvenlyRow loaded />);
    expect(screen.getByText("Loaded evenly")).toBeTruthy();
  });
  it("CoachbayOnboardToiletCheckedRow", () => {
    const { rerender } = render(<CoachbayOnboardToiletCheckedRow />);
    expect(screen.getByText("Toilet not checked")).toBeTruthy();
    rerender(<CoachbayOnboardToiletCheckedRow toiletChecked />);
    expect(screen.getByText("Toilet checked")).toBeTruthy();
  });
  it("CoachbayAisleClearedRow", () => {
    const { rerender } = render(<CoachbayAisleClearedRow />);
    expect(screen.getByText("Not cleared")).toBeTruthy();
    rerender(<CoachbayAisleClearedRow cleared />);
    expect(screen.getByText("Cleared")).toBeTruthy();
  });
  it("CoachbayWalkroundDoneRow", () => {
    const { rerender } = render(<CoachbayWalkroundDoneRow />);
    expect(screen.getByText("Walkround not done")).toBeTruthy();
    rerender(<CoachbayWalkroundDoneRow walkedRound />);
    expect(screen.getByText("Walkround done")).toBeTruthy();
  });
  it("CoachbayDoorsClosedConfirmedRow", () => {
    const { rerender } = render(<CoachbayDoorsClosedConfirmedRow />);
    expect(screen.getByText("Not closed")).toBeTruthy();
    rerender(<CoachbayDoorsClosedConfirmedRow closed />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("CoachbayBayReleasedRow", () => {
    const { rerender } = render(<CoachbayBayReleasedRow />);
    expect(screen.getByText("Not released")).toBeTruthy();
    rerender(<CoachbayBayReleasedRow released />);
    expect(screen.getByText("Released")).toBeTruthy();
  });
});
