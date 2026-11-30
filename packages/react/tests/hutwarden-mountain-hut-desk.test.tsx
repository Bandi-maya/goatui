import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { HutwardenBunkAllocatedRow } from "../src/components/hutwarden-bunk-allocated-row";
import { HutwardenBootsLeftInBootRoomRow } from "../src/components/hutwarden-boots-left-in-boot-room-row";
import { HutwardenRouteIntentionsLoggedRow } from "../src/components/hutwarden-route-intentions-logged-row";
import { HutwardenHutRulesReadRow } from "../src/components/hutwarden-hut-rules-read-row";
import { HutwardenQuietHoursExplainedRow } from "../src/components/hutwarden-quiet-hours-explained-row";
import { HutwardenDinnerSeatingSetRow } from "../src/components/hutwarden-dinner-seating-set-row";
import { HutwardenWaterSourceShownRow } from "../src/components/hutwarden-water-source-shown-row";
import { HutwardenWetKitHungRow } from "../src/components/hutwarden-wet-kit-hung-row";
import { HutwardenLinerHiredRow } from "../src/components/hutwarden-liner-hired-row";
import { HutwardenForecastPostedRow } from "../src/components/hutwarden-forecast-posted-row";
import { HutwardenCashPaymentTakenRow } from "../src/components/hutwarden-cash-payment-taken-row";
import { HutwardenDepartureTimeNotedRow } from "../src/components/hutwarden-departure-time-noted-row";

describe("mountain hut check-in desk", () => {
  it("HutwardenBunkAllocatedRow", () => {
    const { rerender } = render(<HutwardenBunkAllocatedRow />);
    expect(screen.getByText("Not allocated")).toBeTruthy();
    rerender(<HutwardenBunkAllocatedRow allocated />);
    expect(screen.getByText("Allocated")).toBeTruthy();
  });
  it("HutwardenBootsLeftInBootRoomRow", () => {
    const { rerender } = render(<HutwardenBootsLeftInBootRoomRow />);
    expect(screen.getByText("Boots not left")).toBeTruthy();
    rerender(<HutwardenBootsLeftInBootRoomRow bootsLeft />);
    expect(screen.getByText("Boots left")).toBeTruthy();
  });
  it("HutwardenRouteIntentionsLoggedRow", () => {
    const { rerender } = render(<HutwardenRouteIntentionsLoggedRow />);
    expect(screen.getByText("Not logged")).toBeTruthy();
    rerender(<HutwardenRouteIntentionsLoggedRow logged />);
    expect(screen.getByText("Logged")).toBeTruthy();
  });
  it("HutwardenHutRulesReadRow", () => {
    const { rerender } = render(<HutwardenHutRulesReadRow />);
    expect(screen.getByText("Not read")).toBeTruthy();
    rerender(<HutwardenHutRulesReadRow read />);
    expect(screen.getByText("Read")).toBeTruthy();
  });
  it("HutwardenQuietHoursExplainedRow", () => {
    const { rerender } = render(<HutwardenQuietHoursExplainedRow />);
    expect(screen.getByText("Not explained")).toBeTruthy();
    rerender(<HutwardenQuietHoursExplainedRow explained />);
    expect(screen.getByText("Explained")).toBeTruthy();
  });
  it("HutwardenDinnerSeatingSetRow", () => {
    const { rerender } = render(<HutwardenDinnerSeatingSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<HutwardenDinnerSeatingSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("HutwardenWaterSourceShownRow", () => {
    const { rerender } = render(<HutwardenWaterSourceShownRow />);
    expect(screen.getByText("Not shown")).toBeTruthy();
    rerender(<HutwardenWaterSourceShownRow shown />);
    expect(screen.getByText("Shown")).toBeTruthy();
  });
  it("HutwardenWetKitHungRow", () => {
    const { rerender } = render(<HutwardenWetKitHungRow />);
    expect(screen.getByText("Not hung")).toBeTruthy();
    rerender(<HutwardenWetKitHungRow hung />);
    expect(screen.getByText("Hung")).toBeTruthy();
  });
  it("HutwardenLinerHiredRow", () => {
    const { rerender } = render(<HutwardenLinerHiredRow />);
    expect(screen.getByText("Not hired")).toBeTruthy();
    rerender(<HutwardenLinerHiredRow hired />);
    expect(screen.getByText("Hired")).toBeTruthy();
  });
  it("HutwardenForecastPostedRow", () => {
    const { rerender } = render(<HutwardenForecastPostedRow />);
    expect(screen.getByText("Not posted")).toBeTruthy();
    rerender(<HutwardenForecastPostedRow posted />);
    expect(screen.getByText("Posted")).toBeTruthy();
  });
  it("HutwardenCashPaymentTakenRow", () => {
    const { rerender } = render(<HutwardenCashPaymentTakenRow />);
    expect(screen.getByText("Not taken")).toBeTruthy();
    rerender(<HutwardenCashPaymentTakenRow taken />);
    expect(screen.getByText("Taken")).toBeTruthy();
  });
  it("HutwardenDepartureTimeNotedRow", () => {
    const { rerender } = render(<HutwardenDepartureTimeNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<HutwardenDepartureTimeNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
});
