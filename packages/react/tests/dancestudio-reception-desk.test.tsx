import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { DancestudioClassRegisterOpenedRow } from "../src/components/dancestudio-class-register-opened-row";
import { DancestudioStudentSignedInRow } from "../src/components/dancestudio-student-signed-in-row";
import { DancestudioTrialClassBookedRow } from "../src/components/dancestudio-trial-class-booked-row";
import { DancestudioRoomKeyIssuedRow } from "../src/components/dancestudio-room-key-issued-row";
import { DancestudioMirrorsWipedRow } from "../src/components/dancestudio-mirrors-wiped-row";
import { DancestudioSpeakerPairedRow } from "../src/components/dancestudio-speaker-paired-row";
import { DancestudioBarresCheckedRow } from "../src/components/dancestudio-barres-checked-row";
import { DancestudioDressCodeNotedRow } from "../src/components/dancestudio-dress-code-noted-row";
import { DancestudioShoeShelfStockedRow } from "../src/components/dancestudio-shoe-shelf-stocked-row";
import { DancestudioTermFlyerGivenRow } from "../src/components/dancestudio-term-flyer-given-row";
import { DancestudioChangingRoomUnlockedRow } from "../src/components/dancestudio-changing-room-unlocked-row";
import { DancestudioPickupTimeNotedRow } from "../src/components/dancestudio-pickup-time-noted-row";

describe("dance studio reception desk", () => {
  it("DancestudioClassRegisterOpenedRow", () => {
    const { rerender } = render(<DancestudioClassRegisterOpenedRow />);
    expect(screen.getByText("Not opened")).toBeTruthy();
    rerender(<DancestudioClassRegisterOpenedRow opened />);
    expect(screen.getByText("Opened")).toBeTruthy();
  });
  it("DancestudioStudentSignedInRow", () => {
    const { rerender } = render(<DancestudioStudentSignedInRow />);
    expect(screen.getByText("Not signed in")).toBeTruthy();
    rerender(<DancestudioStudentSignedInRow signedIn />);
    expect(screen.getByText("Signed in")).toBeTruthy();
  });
  it("DancestudioTrialClassBookedRow", () => {
    const { rerender } = render(<DancestudioTrialClassBookedRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<DancestudioTrialClassBookedRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("DancestudioRoomKeyIssuedRow", () => {
    const { rerender } = render(<DancestudioRoomKeyIssuedRow />);
    expect(screen.getByText("Not issued")).toBeTruthy();
    rerender(<DancestudioRoomKeyIssuedRow issued />);
    expect(screen.getByText("Issued")).toBeTruthy();
  });
  it("DancestudioMirrorsWipedRow", () => {
    const { rerender } = render(<DancestudioMirrorsWipedRow />);
    expect(screen.getByText("Not wiped")).toBeTruthy();
    rerender(<DancestudioMirrorsWipedRow wiped />);
    expect(screen.getByText("Wiped")).toBeTruthy();
  });
  it("DancestudioSpeakerPairedRow", () => {
    const { rerender } = render(<DancestudioSpeakerPairedRow />);
    expect(screen.getByText("Not paired")).toBeTruthy();
    rerender(<DancestudioSpeakerPairedRow paired />);
    expect(screen.getByText("Paired")).toBeTruthy();
  });
  it("DancestudioBarresCheckedRow", () => {
    const { rerender } = render(<DancestudioBarresCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<DancestudioBarresCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("DancestudioDressCodeNotedRow", () => {
    const { rerender } = render(<DancestudioDressCodeNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<DancestudioDressCodeNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("DancestudioShoeShelfStockedRow", () => {
    const { rerender } = render(<DancestudioShoeShelfStockedRow />);
    expect(screen.getByText("Not stocked")).toBeTruthy();
    rerender(<DancestudioShoeShelfStockedRow stocked />);
    expect(screen.getByText("Stocked")).toBeTruthy();
  });
  it("DancestudioTermFlyerGivenRow", () => {
    const { rerender } = render(<DancestudioTermFlyerGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<DancestudioTermFlyerGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
  it("DancestudioChangingRoomUnlockedRow", () => {
    const { rerender } = render(<DancestudioChangingRoomUnlockedRow />);
    expect(screen.getByText("Not unlocked")).toBeTruthy();
    rerender(<DancestudioChangingRoomUnlockedRow unlocked />);
    expect(screen.getByText("Unlocked")).toBeTruthy();
  });
  it("DancestudioPickupTimeNotedRow", () => {
    const { rerender } = render(<DancestudioPickupTimeNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<DancestudioPickupTimeNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
});
