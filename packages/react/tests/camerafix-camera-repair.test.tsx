import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CamerafixTicketOpenedRow } from "../src/components/camerafix-ticket-opened-row";
import { CamerafixBodyPhotographedRow } from "../src/components/camerafix-body-photographed-row";
import { CamerafixSerialRecordedRow } from "../src/components/camerafix-serial-recorded-row";
import { CamerafixLensCappedRow } from "../src/components/camerafix-lens-capped-row";
import { CamerafixBatteryRemovedRow } from "../src/components/camerafix-battery-removed-row";
import { CamerafixCardEjectedRow } from "../src/components/camerafix-card-ejected-row";
import { CamerafixShutterTestedRow } from "../src/components/camerafix-shutter-tested-row";
import { CamerafixSensorInspectedRow } from "../src/components/camerafix-sensor-inspected-row";
import { CamerafixStrapTaggedRow } from "../src/components/camerafix-strap-tagged-row";
import { CamerafixEstimateSentRow } from "../src/components/camerafix-estimate-sent-row";
import { CamerafixDepositTakenRow } from "../src/components/camerafix-deposit-taken-row";
import { CamerafixShelfAssignedRow } from "../src/components/camerafix-shelf-assigned-row";

describe("camera drop-off desk", () => {
  it("CamerafixTicketOpenedRow", () => {
    const { rerender } = render(<CamerafixTicketOpenedRow />);
    expect(screen.getByText("Not opened")).toBeTruthy();
    rerender(<CamerafixTicketOpenedRow opened />);
    expect(screen.getByText("Opened")).toBeTruthy();
  });
  it("CamerafixBodyPhotographedRow", () => {
    const { rerender } = render(<CamerafixBodyPhotographedRow />);
    expect(screen.getByText("Not photographed")).toBeTruthy();
    rerender(<CamerafixBodyPhotographedRow photographed />);
    expect(screen.getByText("Photographed")).toBeTruthy();
  });
  it("CamerafixSerialRecordedRow", () => {
    const { rerender } = render(<CamerafixSerialRecordedRow />);
    expect(screen.getByText("Not recorded")).toBeTruthy();
    rerender(<CamerafixSerialRecordedRow recorded />);
    expect(screen.getByText("Recorded")).toBeTruthy();
  });
  it("CamerafixLensCappedRow", () => {
    const { rerender } = render(<CamerafixLensCappedRow />);
    expect(screen.getByText("Not capped")).toBeTruthy();
    rerender(<CamerafixLensCappedRow capped />);
    expect(screen.getByText("Capped")).toBeTruthy();
  });
  it("CamerafixBatteryRemovedRow", () => {
    const { rerender } = render(<CamerafixBatteryRemovedRow />);
    expect(screen.getByText("Not removed")).toBeTruthy();
    rerender(<CamerafixBatteryRemovedRow removed />);
    expect(screen.getByText("Removed")).toBeTruthy();
  });
  it("CamerafixCardEjectedRow", () => {
    const { rerender } = render(<CamerafixCardEjectedRow />);
    expect(screen.getByText("Not ejected")).toBeTruthy();
    rerender(<CamerafixCardEjectedRow ejected />);
    expect(screen.getByText("Ejected")).toBeTruthy();
  });
  it("CamerafixShutterTestedRow", () => {
    const { rerender } = render(<CamerafixShutterTestedRow />);
    expect(screen.getByText("Not tested")).toBeTruthy();
    rerender(<CamerafixShutterTestedRow tested />);
    expect(screen.getByText("Tested")).toBeTruthy();
  });
  it("CamerafixSensorInspectedRow", () => {
    const { rerender } = render(<CamerafixSensorInspectedRow />);
    expect(screen.getByText("Not inspected")).toBeTruthy();
    rerender(<CamerafixSensorInspectedRow inspected />);
    expect(screen.getByText("Inspected")).toBeTruthy();
  });
  it("CamerafixStrapTaggedRow", () => {
    const { rerender } = render(<CamerafixStrapTaggedRow />);
    expect(screen.getByText("Not tagged")).toBeTruthy();
    rerender(<CamerafixStrapTaggedRow tagged />);
    expect(screen.getByText("Tagged")).toBeTruthy();
  });
  it("CamerafixEstimateSentRow", () => {
    const { rerender } = render(<CamerafixEstimateSentRow />);
    expect(screen.getByText("Not sent")).toBeTruthy();
    rerender(<CamerafixEstimateSentRow sent />);
    expect(screen.getByText("Sent")).toBeTruthy();
  });
  it("CamerafixDepositTakenRow", () => {
    const { rerender } = render(<CamerafixDepositTakenRow />);
    expect(screen.getByText("Not taken")).toBeTruthy();
    rerender(<CamerafixDepositTakenRow taken />);
    expect(screen.getByText("Taken")).toBeTruthy();
  });
  it("CamerafixShelfAssignedRow", () => {
    const { rerender } = render(<CamerafixShelfAssignedRow />);
    expect(screen.getByText("Not assigned")).toBeTruthy();
    rerender(<CamerafixShelfAssignedRow assigned />);
    expect(screen.getByText("Assigned")).toBeTruthy();
  });
});
