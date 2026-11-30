import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { BackdropColorChoiceRow } from "../src/components/backdrop-color-choice-row";

import { TravelFeeRow } from "../src/components/travel-fee-row";
import { CrewCallTimeRow } from "../src/components/crew-call-time-row";


import { ModelReleaseSignedRow } from "../src/components/model-release-signed-row";
import { LocationScoutNoteRow } from "../src/components/location-scout-note-row";
import { PrintOrderStatusRow } from "../src/components/print-order-status-row";
import { ClientAlbumDeliveryRow } from "../src/components/client-album-delivery-row";
import { SessionPackagePickerRow } from "../src/components/session-package-picker-row";
import { GoldenHourTimeTile } from "../src/components/golden-hour-time-tile";
import { EditingTurnaroundChipExtra2 as EditingTurnaroundChip } from "../src/components/editing-turnaround-chip-extra2";
import { RetouchRequestRowExtra2 as RetouchRequestRow } from "../src/components/retouch-request-row-extra2";
import { ShotListItemRowExtra2 as ShotListItemRow } from "../src/components/shot-list-item-row-extra2";

describe("photography studio", () => {
  it("backdrop toggles", () => {
    const fn = vi.fn();
    render(<BackdropColorChoiceRow tone="primary" onChosenChange={fn} />);
    expect(screen.getByRole("img", { name: "primary swatch" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Choose" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Chosen" })).toBeTruthy();
  });
  it("retouch done", () => {
    render(<RetouchRequestRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark done" }));
    expect(screen.getByRole("button", { name: "Done" })).toBeTruthy();
  });
  it("travel fee beyond radius and free", () => {
    const { rerender } = render(<TravelFeeRow km={38} freeWithinKm={20} perKm={25} />);
    expect(screen.getByText("450")).toBeTruthy();
    rerender(<TravelFeeRow km={10} />);
    expect(screen.getByText("No fee")).toBeTruthy();
  });
  it("crew confirmed", () => {
    const { rerender } = render(<CrewCallTimeRow />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
    rerender(<CrewCallTimeRow confirmed={false} />);
    expect(screen.getByText("Awaiting")).toBeTruthy();
  });
  it("shot captured", () => {
    const fn = vi.fn();
    render(<ShotListItemRow onCapturedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Capture" }));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("turnaround chip", () => {
    const { rerender } = render(<EditingTurnaroundChip days={1} rush />);
    expect(screen.getByText("1 day")).toBeTruthy();
    expect(screen.getByText("rush edit")).toBeTruthy();
    rerender(<EditingTurnaroundChip days={14} />);
    expect(screen.getByText("standard edit")).toBeTruthy();
  });
  it("release signed", () => {
    const { rerender } = render(<ModelReleaseSignedRow />);
    expect(screen.getByText("Release signed")).toBeTruthy();
    rerender(<ModelReleaseSignedRow signed={false} />);
    expect(screen.getByText("Release missing")).toBeTruthy();
  });
  it("scout note", () => {
    render(<LocationScoutNoteRow location="Rooftop" />);
    expect(screen.getByText("Rooftop")).toBeTruthy();
  });
  it("print status", () => {
    render(<PrintOrderStatusRow status="shipped" />);
    expect(screen.getByText("shipped")).toBeTruthy();
  });
  it("album delivery", () => {
    const fn = vi.fn();
    const { rerender } = render(<ClientAlbumDeliveryRow onSend={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Send link" }));
    expect(fn).toHaveBeenCalledOnce();
    rerender(<ClientAlbumDeliveryRow delivered />);
    expect(screen.getByText("Delivered")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("package picker", () => {
    const fn = vi.fn();
    render(<SessionPackagePickerRow onPackageChange={fn} />);
    expect(screen.getByRole("radio", { name: /Classic/ }).getAttribute("aria-checked")).toBe("true");
    fireEvent.click(screen.getByRole("radio", { name: /Mini/ }));
    expect(fn).toHaveBeenCalledWith("mini");
  });
  it("golden hour", () => {
    render(<GoldenHourTimeTile goldenStart="5:00 PM" goldenEnd="5:45 PM" />);
    expect(screen.getByText("5:00 PM to 5:45 PM")).toBeTruthy();
  });
});
