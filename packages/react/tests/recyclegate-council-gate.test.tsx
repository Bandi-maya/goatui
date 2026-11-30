import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RecyclegateVehiclePlateReadRow } from "../src/components/recyclegate-vehicle-plate-read-row";
import { RecyclegateChildrenKeptInCarRow } from "../src/components/recyclegate-children-kept-in-car-row";
import { RecyclegateEngineSwitchedOffRow } from "../src/components/recyclegate-engine-switched-off-row";
import { RecyclegateBayDirectedRow } from "../src/components/recyclegate-bay-directed-row";
import { RecyclegateSiteMapGivenRow } from "../src/components/recyclegate-site-map-given-row";
import { RecyclegateTailgateOpenedRow } from "../src/components/recyclegate-tailgate-opened-row";
import { RecyclegatePetsSecuredRow } from "../src/components/recyclegate-pets-secured-row";
import { RecyclegateCabinLogEnteredRow } from "../src/components/recyclegate-cabin-log-entered-row";
import { RecyclegateTrafficLightSetRow } from "../src/components/recyclegate-traffic-light-set-row";
import { RecyclegateFullSignTurnedRow } from "../src/components/recyclegate-full-sign-turned-row";
import { RecyclegateClosingSweepDoneRow } from "../src/components/recyclegate-closing-sweep-done-row";
import { RecyclegateExitClearConfirmedRow } from "../src/components/recyclegate-exit-clear-confirmed-row";

describe("recycling centre gate cabin", () => {
  it("RecyclegateVehiclePlateReadRow", () => {
    const { rerender } = render(<RecyclegateVehiclePlateReadRow />);
    expect(screen.getByText("Not read")).toBeTruthy();
    rerender(<RecyclegateVehiclePlateReadRow plateRead />);
    expect(screen.getByText("Read")).toBeTruthy();
  });
  it("RecyclegateChildrenKeptInCarRow", () => {
    const { rerender } = render(<RecyclegateChildrenKeptInCarRow />);
    expect(screen.getByText("Not staying in car")).toBeTruthy();
    rerender(<RecyclegateChildrenKeptInCarRow kept />);
    expect(screen.getByText("Staying in car")).toBeTruthy();
  });
  it("RecyclegateEngineSwitchedOffRow", () => {
    const { rerender } = render(<RecyclegateEngineSwitchedOffRow />);
    expect(screen.getByText("Still running")).toBeTruthy();
    rerender(<RecyclegateEngineSwitchedOffRow engineOff />);
    expect(screen.getByText("Switched off")).toBeTruthy();
  });
  it("RecyclegateBayDirectedRow", () => {
    const { rerender } = render(<RecyclegateBayDirectedRow />);
    expect(screen.getByText("Not directed")).toBeTruthy();
    rerender(<RecyclegateBayDirectedRow directed />);
    expect(screen.getByText("Directed")).toBeTruthy();
  });
  it("RecyclegateSiteMapGivenRow", () => {
    const { rerender } = render(<RecyclegateSiteMapGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<RecyclegateSiteMapGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
  it("RecyclegateTailgateOpenedRow", () => {
    const { rerender } = render(<RecyclegateTailgateOpenedRow />);
    expect(screen.getByText("Not opened")).toBeTruthy();
    rerender(<RecyclegateTailgateOpenedRow opened />);
    expect(screen.getByText("Opened")).toBeTruthy();
  });
  it("RecyclegatePetsSecuredRow", () => {
    const { rerender } = render(<RecyclegatePetsSecuredRow />);
    expect(screen.getByText("Not secured")).toBeTruthy();
    rerender(<RecyclegatePetsSecuredRow secured />);
    expect(screen.getByText("Secured")).toBeTruthy();
  });
  it("RecyclegateCabinLogEnteredRow", () => {
    const { rerender } = render(<RecyclegateCabinLogEnteredRow />);
    expect(screen.getByText("Not entered")).toBeTruthy();
    rerender(<RecyclegateCabinLogEnteredRow entered />);
    expect(screen.getByText("Entered")).toBeTruthy();
  });
  it("RecyclegateTrafficLightSetRow", () => {
    const { rerender } = render(<RecyclegateTrafficLightSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<RecyclegateTrafficLightSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("RecyclegateFullSignTurnedRow", () => {
    const { rerender } = render(<RecyclegateFullSignTurnedRow />);
    expect(screen.getByText("Not turned")).toBeTruthy();
    rerender(<RecyclegateFullSignTurnedRow turned />);
    expect(screen.getByText("Turned")).toBeTruthy();
  });
  it("RecyclegateClosingSweepDoneRow", () => {
    const { rerender } = render(<RecyclegateClosingSweepDoneRow />);
    expect(screen.getByText("Not done")).toBeTruthy();
    rerender(<RecyclegateClosingSweepDoneRow swept />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("RecyclegateExitClearConfirmedRow", () => {
    const { rerender } = render(<RecyclegateExitClearConfirmedRow />);
    expect(screen.getByText("Not confirmed")).toBeTruthy();
    rerender(<RecyclegateExitClearConfirmedRow cleared />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
});
