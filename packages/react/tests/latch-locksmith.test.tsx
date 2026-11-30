import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LatchCylinderRekeyedRow } from "../src/components/latch-cylinder-rekeyed-row";
import { LatchDeadboltFittedRow } from "../src/components/latch-deadbolt-fitted-row";
import { LatchMasterKeySystemRow } from "../src/components/latch-master-key-system-row";
import { LatchCallOutArrivedRow } from "../src/components/latch-call-out-arrived-row";
import { LatchLockoutEntryRow } from "../src/components/latch-lockout-entry-row";
import { LatchSafeOpenedRow } from "../src/components/latch-safe-opened-row";
import { LatchTransponderProgrammedRow } from "../src/components/latch-transponder-programmed-row";
import { LatchWindowLockFittedRow } from "../src/components/latch-window-lock-fitted-row";
import { LatchPadlockSuppliedRow } from "../src/components/latch-padlock-supplied-row";
import { LatchLetterboxLockFittedRow } from "../src/components/latch-letterbox-lock-fitted-row";
import { LatchGarageRemoteProgrammedRow } from "../src/components/latch-garage-remote-programmed-row";
import { LatchSecurityCheckRow } from "../src/components/latch-security-check-row";

describe("vet clinic visit", () => {
  it("LatchCylinderRekeyedRow", () => {
    const { rerender } = render(<LatchCylinderRekeyedRow />);
    expect(screen.getByText("Not rekeyed")).toBeTruthy();
    rerender(<LatchCylinderRekeyedRow rekeyed />);
    expect(screen.getByText("Rekeyed")).toBeTruthy();
  });
  it("LatchDeadboltFittedRow", () => {
    const { rerender } = render(<LatchDeadboltFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<LatchDeadboltFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("LatchMasterKeySystemRow", () => {
    const { rerender } = render(<LatchMasterKeySystemRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<LatchMasterKeySystemRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("LatchCallOutArrivedRow", () => {
    const { rerender } = render(<LatchCallOutArrivedRow />);
    expect(screen.getByText("On the way")).toBeTruthy();
    rerender(<LatchCallOutArrivedRow arrived />);
    expect(screen.getByText("Arrived")).toBeTruthy();
  });
  it("LatchLockoutEntryRow", () => {
    const { rerender } = render(<LatchLockoutEntryRow />);
    expect(screen.getByText("Locked")).toBeTruthy();
    rerender(<LatchLockoutEntryRow opened />);
    expect(screen.getByText("Opened")).toBeTruthy();
  });
  it("LatchSafeOpenedRow", () => {
    const { rerender } = render(<LatchSafeOpenedRow />);
    expect(screen.getByText("Locked")).toBeTruthy();
    rerender(<LatchSafeOpenedRow opened />);
    expect(screen.getByText("Opened")).toBeTruthy();
  });
  it("LatchTransponderProgrammedRow", () => {
    const { rerender } = render(<LatchTransponderProgrammedRow />);
    expect(screen.getByText("Not programmed")).toBeTruthy();
    rerender(<LatchTransponderProgrammedRow programmed />);
    expect(screen.getByText("Programmed")).toBeTruthy();
  });
  it("LatchWindowLockFittedRow", () => {
    const { rerender } = render(<LatchWindowLockFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<LatchWindowLockFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("LatchPadlockSuppliedRow", () => {
    const { rerender } = render(<LatchPadlockSuppliedRow />);
    expect(screen.getByText("Not supplied")).toBeTruthy();
    rerender(<LatchPadlockSuppliedRow supplied />);
    expect(screen.getByText("Supplied")).toBeTruthy();
  });
  it("LatchLetterboxLockFittedRow", () => {
    const { rerender } = render(<LatchLetterboxLockFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<LatchLetterboxLockFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("LatchGarageRemoteProgrammedRow", () => {
    const { rerender } = render(<LatchGarageRemoteProgrammedRow />);
    expect(screen.getByText("Not programmed")).toBeTruthy();
    rerender(<LatchGarageRemoteProgrammedRow programmed />);
    expect(screen.getByText("Programmed")).toBeTruthy();
  });
  it("LatchSecurityCheckRow", () => {
    const { rerender } = render(<LatchSecurityCheckRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<LatchSecurityCheckRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
});
