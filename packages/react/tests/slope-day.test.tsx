import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SlopeWeatherRow } from "../src/components/slope-weather-row";
import { SlopeRestaurantBookingRow } from "../src/components/slope-restaurant-booking-row";
import { SlopeMeetingPointRow } from "../src/components/slope-meeting-point-row";
import { SlopeHelmetRuleRow } from "../src/components/slope-helmet-rule-row";
import { SlopeGroomingTimeRow } from "../src/components/slope-grooming-time-row";
import { SlopeSingleRiderLaneRow } from "../src/components/slope-single-rider-lane-row";
import { SlopeWaxAndEdgeServiceRow } from "../src/components/slope-wax-and-edge-service-row";
import { SlopeBeginnerAreaRow } from "../src/components/slope-beginner-area-row";
import { SlopeSnowParkRow } from "../src/components/slope-snow-park-row";
import { SlopeFirstAidPostRow } from "../src/components/slope-first-aid-post-row";
import { SlopeNightSkiingRow } from "../src/components/slope-night-skiing-row";
import { SlopeTrailMapPickupRow } from "../src/components/slope-trail-map-pickup-row";

describe("slope day", () => {
  it("SlopeWeatherRow", () => {
    const { rerender } = render(<SlopeWeatherRow />);
    expect(screen.getByText("Snowing")).toBeTruthy();
    rerender(<SlopeWeatherRow clear />);
    expect(screen.getByText("Clear")).toBeTruthy();
  });
  it("SlopeRestaurantBookingRow", () => {
    const { rerender } = render(<SlopeRestaurantBookingRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<SlopeRestaurantBookingRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("SlopeMeetingPointRow", () => {
    const { rerender } = render(<SlopeMeetingPointRow />);
    expect(screen.getByText("Not confirmed")).toBeTruthy();
    rerender(<SlopeMeetingPointRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("SlopeHelmetRuleRow", () => {
    const { rerender } = render(<SlopeHelmetRuleRow />);
    expect(screen.getByText("Optional")).toBeTruthy();
    rerender(<SlopeHelmetRuleRow required />);
    expect(screen.getByText("Required")).toBeTruthy();
  });
  it("SlopeGroomingTimeRow", () => {
    const { rerender } = render(<SlopeGroomingTimeRow />);
    expect(screen.getByText("Not groomed")).toBeTruthy();
    rerender(<SlopeGroomingTimeRow groomed />);
    expect(screen.getByText("Groomed")).toBeTruthy();
  });
  it("SlopeSingleRiderLaneRow", () => {
    const { rerender } = render(<SlopeSingleRiderLaneRow />);
    expect(screen.getByText("Closed")).toBeTruthy();
    rerender(<SlopeSingleRiderLaneRow open />);
    expect(screen.getByText("Open")).toBeTruthy();
  });
  it("SlopeWaxAndEdgeServiceRow", () => {
    const { rerender } = render(<SlopeWaxAndEdgeServiceRow />);
    expect(screen.getByText("Not added")).toBeTruthy();
    rerender(<SlopeWaxAndEdgeServiceRow added />);
    expect(screen.getByText("Added")).toBeTruthy();
  });
  it("SlopeBeginnerAreaRow", () => {
    const { rerender } = render(<SlopeBeginnerAreaRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<SlopeBeginnerAreaRow open={false} />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("SlopeSnowParkRow", () => {
    const { rerender } = render(<SlopeSnowParkRow />);
    expect(screen.getByText("Closed")).toBeTruthy();
    rerender(<SlopeSnowParkRow open />);
    expect(screen.getByText("Open")).toBeTruthy();
  });
  it("SlopeFirstAidPostRow", () => {
    const { rerender } = render(<SlopeFirstAidPostRow />);
    expect(screen.getByText("Staffed")).toBeTruthy();
    rerender(<SlopeFirstAidPostRow staffed={false} />);
    expect(screen.getByText("Unstaffed")).toBeTruthy();
  });
  it("SlopeNightSkiingRow", () => {
    const { rerender } = render(<SlopeNightSkiingRow />);
    expect(screen.getByText("Off")).toBeTruthy();
    rerender(<SlopeNightSkiingRow on />);
    expect(screen.getByText("On")).toBeTruthy();
  });
  it("SlopeTrailMapPickupRow", () => {
    const { rerender } = render(<SlopeTrailMapPickupRow />);
    expect(screen.getByText("Not collected")).toBeTruthy();
    rerender(<SlopeTrailMapPickupRow collected />);
    expect(screen.getByText("Collected")).toBeTruthy();
  });
});
