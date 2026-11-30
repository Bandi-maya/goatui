import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { VenueCeremonyLicenceRow, VenueCateringPerHeadRow, VenueBarPackageRow, VenueAccommodationRoomsRow, VenueCurfewRow, VenueOutdoorBackupRow, VenueTastingDateRow, VenueProvisionalHoldRow, VenueMusicEndTimeRow, VenueSeatingLayoutOptionsRow, VenueMinimumSpendRow, VenueCloakroomRow } from "../src";

describe("venue rows", () => {
  it("VenueCeremonyLicenceRow says Licensed or Not licensed", () => {
    const { rerender } = render(<VenueCeremonyLicenceRow licensed />);
    expect(screen.getByText("Licensed")).toBeInTheDocument();
    rerender(<VenueCeremonyLicenceRow licensed={false} />);
    expect(screen.getByText("Not licensed")).toBeInTheDocument();
  });
  it("VenueCateringPerHeadRow shows price and minimum", () => {
    render(<VenueCateringPerHeadRow perHead="$68 per head" minimumGuests="40" />);
    expect(screen.getByText("$68 per head")).toBeInTheDocument();
    expect(screen.getByText("Min 40")).toBeInTheDocument();
  });
  it("VenueBarPackageRow says Included or Optional", () => {
    const { rerender } = render(<VenueBarPackageRow packageName="Drinks" included />);
    expect(screen.getByText("Included")).toBeInTheDocument();
    rerender(<VenueBarPackageRow packageName="Drinks" included={false} />);
    expect(screen.getByText("Optional")).toBeInTheDocument();
  });
  it("VenueAccommodationRoomsRow shows rooms", () => {
    const { rerender } = render(<VenueAccommodationRoomsRow rooms={8} sleeps="20" />);
    expect(screen.getByText("8 rooms")).toBeInTheDocument();
    expect(screen.getByText("Sleeps 20")).toBeInTheDocument();
    rerender(<VenueAccommodationRoomsRow rooms={1} />);
    expect(screen.getByText("1 room")).toBeInTheDocument();
  });
  it("VenueCurfewRow says Hard stop or Flexible", () => {
    const { rerender } = render(<VenueCurfewRow time="11:30 pm" hard />);
    expect(screen.getByText("Hard stop")).toBeInTheDocument();
    rerender(<VenueCurfewRow time="Midnight" hard={false} />);
    expect(screen.getByText("Flexible")).toBeInTheDocument();
  });
  it("VenueOutdoorBackupRow says Confirmed or Not confirmed", () => {
    const { rerender } = render(<VenueOutdoorBackupRow backup="Marquee" confirmed />);
    expect(screen.getByText("Confirmed")).toBeInTheDocument();
    rerender(<VenueOutdoorBackupRow backup="Barn" confirmed={false} />);
    expect(screen.getByText("Not confirmed")).toBeInTheDocument();
  });
  it("VenueTastingDateRow says Booked or Not booked", () => {
    const { rerender } = render(<VenueTastingDateRow date="14 Apr" booked />);
    expect(screen.getByText("Booked")).toBeInTheDocument();
    rerender(<VenueTastingDateRow date="14 Apr" booked={false} />);
    expect(screen.getByText("Not booked")).toBeInTheDocument();
  });
  it("VenueProvisionalHoldRow says Held or Not held", () => {
    const { rerender } = render(<VenueProvisionalHoldRow until="30 Apr" held />);
    expect(screen.getByText("Held")).toBeInTheDocument();
    rerender(<VenueProvisionalHoldRow until="30 Apr" held={false} />);
    expect(screen.getByText("Not held")).toBeInTheDocument();
  });
  it("VenueMusicEndTimeRow shows the time", () => {
    render(<VenueMusicEndTimeRow time="11:00 pm" />);
    expect(screen.getByText("11:00 pm")).toBeInTheDocument();
  });
  it("VenueSeatingLayoutOptionsRow lists layouts", () => {
    render(<VenueSeatingLayoutOptionsRow layouts={[{ name: "Round tables", capacity: "120" }]} />);
    expect(screen.getByText("Layouts · 1")).toBeInTheDocument();
    expect(screen.getByText("120")).toBeInTheDocument();
  });
  it("VenueMinimumSpendRow says Met or Not met", () => {
    const { rerender } = render(<VenueMinimumSpendRow minimum="$5,000" spent="$3,200" met={false} />);
    expect(screen.getByText("$3,200 of $5,000")).toBeInTheDocument();
    expect(screen.getByText("Not met")).toBeInTheDocument();
    rerender(<VenueMinimumSpendRow minimum="$5,000" spent="$5,400" met />);
    expect(screen.getByText("Met")).toBeInTheDocument();
  });
  it("VenueCloakroomRow says Included or Not included", () => {
    const { rerender } = render(<VenueCloakroomRow included />);
    expect(screen.getByText("Included")).toBeInTheDocument();
    rerender(<VenueCloakroomRow included={false} />);
    expect(screen.getByText("Not included")).toBeInTheDocument();
  });
});
