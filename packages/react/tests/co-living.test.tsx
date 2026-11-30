import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ChoreRotaRow } from "../src/components/chore-rota-row";
import { HouseRulesNoteRow } from "../src/components/house-rules-note-row";
import { GuestOvernightNoticeRow } from "../src/components/guest-overnight-notice-row";
import { SharedShoppingListRow } from "../src/components/shared-shopping-list-row";
import { HouseMeetingRow } from "../src/components/house-meeting-row";
import { ParcelAndMailRow } from "../src/components/parcel-and-mail-row";
import { FridgeShelfAssignmentRow } from "../src/components/fridge-shelf-assignment-row";
import { LaundryMachineTurnRow } from "../src/components/laundry-machine-turn-row";
import { HouseWifiDetailsRow } from "../src/components/house-wifi-details-row";
import { HousemateWelcomePackRow } from "../src/components/housemate-welcome-pack-row";
import { SharedEquipmentLoanRow } from "../src/components/shared-equipment-loan-row";
import { BikeStorageSpaceRow } from "../src/components/bike-storage-space-row";

describe("co-living", () => {
  it("chore done toggle", () => {
    const fn = vi.fn();
    render(<ChoreRotaRow onDoneChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Mark done" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Done" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("house rule state", () => {
    const { rerender } = render(<HouseRulesNoteRow />);
    expect(screen.getByText("Agreed")).toBeTruthy();
    rerender(<HouseRulesNoteRow agreed={false} />);
    expect(screen.getByText("Proposed")).toBeTruthy();
  });
  it("guest nights plural", () => {
    const { rerender } = render(<GuestOvernightNoticeRow />);
    expect(screen.getByText("2 nights")).toBeTruthy();
    expect(screen.getByText("Not shared")).toBeTruthy();
    rerender(<GuestOvernightNoticeRow nights={1} shared />);
    expect(screen.getByText("1 night")).toBeTruthy();
    expect(screen.getByText("Housemates told")).toBeTruthy();
  });
  it("shopping bought", () => {
    const fn = vi.fn();
    render(<SharedShoppingListRow onBoughtChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Needed" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Bought" })).toBeTruthy();
  });
  it("meeting rsvp", () => {
    const fn = vi.fn();
    render(<HouseMeetingRow onGoingChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "RSVP" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Going" })).toBeTruthy();
  });
  it("parcel collected", () => {
    const { rerender } = render(<ParcelAndMailRow />);
    expect(screen.getByText("Waiting")).toBeTruthy();
    rerender(<ParcelAndMailRow collected />);
    expect(screen.getByText("Collected")).toBeTruthy();
  });
  it("fridge shelf", () => {
    const { rerender } = render(<FridgeShelfAssignmentRow />);
    expect(screen.getByText("Assigned")).toBeTruthy();
    rerender(<FridgeShelfAssignmentRow assigned={false} />);
    expect(screen.getByText("Free")).toBeTruthy();
  });
  it("laundry states", () => {
    const { rerender } = render(<LaundryMachineTurnRow />);
    expect(screen.getByText("Running")).toBeTruthy();
    rerender(<LaundryMachineTurnRow state="free" />);
    expect(screen.getByText("Free")).toBeTruthy();
    rerender(<LaundryMachineTurnRow state="waiting" />);
    expect(screen.getByText("Waiting to empty")).toBeTruthy();
  });
  it("wifi online", () => {
    const { rerender } = render(<HouseWifiDetailsRow />);
    expect(screen.getByText("Online")).toBeTruthy();
    rerender(<HouseWifiDetailsRow online={false} />);
    expect(screen.getByText("Offline")).toBeTruthy();
  });
  it("welcome pack", () => {
    const { rerender } = render(<HousemateWelcomePackRow />);
    expect(screen.getByText("To give")).toBeTruthy();
    rerender(<HousemateWelcomePackRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
  it("equipment loan states", () => {
    const { rerender } = render(<SharedEquipmentLoanRow />);
    expect(screen.getByText("On loan")).toBeTruthy();
    rerender(<SharedEquipmentLoanRow state="returned" />);
    expect(screen.getByText("Returned")).toBeTruthy();
    rerender(<SharedEquipmentLoanRow state="overdue" />);
    expect(screen.getByText("Overdue")).toBeTruthy();
  });
  it("bike space", () => {
    const { rerender } = render(<BikeStorageSpaceRow />);
    expect(screen.getByText("Taken")).toBeTruthy();
    rerender(<BikeStorageSpaceRow taken={false} />);
    expect(screen.getByText("Free")).toBeTruthy();
  });
});
