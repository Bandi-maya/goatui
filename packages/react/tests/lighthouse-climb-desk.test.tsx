import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LighthouseWristbandFittedRow } from "../src/components/lighthouse-wristband-fitted-row";
import { LighthouseFootwearCheckedRow } from "../src/components/lighthouse-footwear-checked-row";
import { LighthouseHeightMeasuredRow } from "../src/components/lighthouse-height-measured-row";
import { LighthouseStepCountToldRow } from "../src/components/lighthouse-step-count-told-row";
import { LighthouseBagsLeftBelowRow } from "../src/components/lighthouse-bags-left-below-row";
import { LighthouseHealthNoticeReadRow } from "../src/components/lighthouse-health-notice-read-row";
import { LighthouseWindSpeedLoggedRow } from "../src/components/lighthouse-wind-speed-logged-row";
import { LighthouseBalconyDoorOpenedRow } from "../src/components/lighthouse-balcony-door-opened-row";
import { LighthouseTorchesIssuedRow } from "../src/components/lighthouse-torches-issued-row";
import { LighthouseDescentRouteExplainedRow } from "../src/components/lighthouse-descent-route-explained-row";
import { LighthouseClimbersCountedDownRow } from "../src/components/lighthouse-climbers-counted-down-row";
import { LighthouseLastClimbPostedRow } from "../src/components/lighthouse-last-climb-posted-row";

describe("lighthouse climb desk", () => {
  it("LighthouseWristbandFittedRow", () => {
    const { rerender } = render(<LighthouseWristbandFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<LighthouseWristbandFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("LighthouseFootwearCheckedRow", () => {
    const { rerender } = render(<LighthouseFootwearCheckedRow />);
    expect(screen.getByText("Footwear not checked")).toBeTruthy();
    rerender(<LighthouseFootwearCheckedRow footwearChecked />);
    expect(screen.getByText("Footwear checked")).toBeTruthy();
  });
  it("LighthouseHeightMeasuredRow", () => {
    const { rerender } = render(<LighthouseHeightMeasuredRow />);
    expect(screen.getByText("Not measured")).toBeTruthy();
    rerender(<LighthouseHeightMeasuredRow measured />);
    expect(screen.getByText("Measured")).toBeTruthy();
  });
  it("LighthouseStepCountToldRow", () => {
    const { rerender } = render(<LighthouseStepCountToldRow />);
    expect(screen.getByText("Not told")).toBeTruthy();
    rerender(<LighthouseStepCountToldRow told />);
    expect(screen.getByText("Told")).toBeTruthy();
  });
  it("LighthouseBagsLeftBelowRow", () => {
    const { rerender } = render(<LighthouseBagsLeftBelowRow />);
    expect(screen.getByText("Not left below")).toBeTruthy();
    rerender(<LighthouseBagsLeftBelowRow left />);
    expect(screen.getByText("Left below")).toBeTruthy();
  });
  it("LighthouseHealthNoticeReadRow", () => {
    const { rerender } = render(<LighthouseHealthNoticeReadRow />);
    expect(screen.getByText("Not read")).toBeTruthy();
    rerender(<LighthouseHealthNoticeReadRow read />);
    expect(screen.getByText("Read")).toBeTruthy();
  });
  it("LighthouseWindSpeedLoggedRow", () => {
    const { rerender } = render(<LighthouseWindSpeedLoggedRow />);
    expect(screen.getByText("Not logged")).toBeTruthy();
    rerender(<LighthouseWindSpeedLoggedRow logged />);
    expect(screen.getByText("Logged")).toBeTruthy();
  });
  it("LighthouseBalconyDoorOpenedRow", () => {
    const { rerender } = render(<LighthouseBalconyDoorOpenedRow />);
    expect(screen.getByText("Not opened")).toBeTruthy();
    rerender(<LighthouseBalconyDoorOpenedRow opened />);
    expect(screen.getByText("Opened")).toBeTruthy();
  });
  it("LighthouseTorchesIssuedRow", () => {
    const { rerender } = render(<LighthouseTorchesIssuedRow />);
    expect(screen.getByText("Not issued")).toBeTruthy();
    rerender(<LighthouseTorchesIssuedRow issued />);
    expect(screen.getByText("Issued")).toBeTruthy();
  });
  it("LighthouseDescentRouteExplainedRow", () => {
    const { rerender } = render(<LighthouseDescentRouteExplainedRow />);
    expect(screen.getByText("Not explained")).toBeTruthy();
    rerender(<LighthouseDescentRouteExplainedRow explained />);
    expect(screen.getByText("Explained")).toBeTruthy();
  });
  it("LighthouseClimbersCountedDownRow", () => {
    const { rerender } = render(<LighthouseClimbersCountedDownRow />);
    expect(screen.getByText("Not counted down")).toBeTruthy();
    rerender(<LighthouseClimbersCountedDownRow countedDown />);
    expect(screen.getByText("Counted down")).toBeTruthy();
  });
  it("LighthouseLastClimbPostedRow", () => {
    const { rerender } = render(<LighthouseLastClimbPostedRow />);
    expect(screen.getByText("Not posted")).toBeTruthy();
    rerender(<LighthouseLastClimbPostedRow posted />);
    expect(screen.getByText("Posted")).toBeTruthy();
  });
});
