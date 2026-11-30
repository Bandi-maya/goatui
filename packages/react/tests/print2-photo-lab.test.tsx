import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Print2PaperFinishRow } from "../src/components/print2-paper-finish-row";
import { Print2PhotoCroppedRow } from "../src/components/print2-photo-cropped-row";
import { Print2ColourProfileRow } from "../src/components/print2-colour-profile-row";
import { Print2ResolutionCheckedRow } from "../src/components/print2-resolution-checked-row";
import { Print2BorderAddedRow } from "../src/components/print2-border-added-row";
import { Print2CanvasStretchedRow } from "../src/components/print2-canvas-stretched-row";
import { Print2FrameFittedRow } from "../src/components/print2-frame-fitted-row";
import { Print2UploadReceivedRow } from "../src/components/print2-upload-received-row";
import { Print2ProofApprovedRow } from "../src/components/print2-proof-approved-row";
import { Print2RedEyeFixedRow } from "../src/components/print2-red-eye-fixed-row";
import { Print2PassportPhotoRow } from "../src/components/print2-passport-photo-row";
import { Print2ReprintQueuedRow } from "../src/components/print2-reprint-queued-row";

describe("vet clinic visit", () => {
  it("Print2PaperFinishRow", () => {
    const { rerender } = render(<Print2PaperFinishRow />);
    expect(screen.getByText("Not loaded")).toBeTruthy();
    rerender(<Print2PaperFinishRow loaded />);
    expect(screen.getByText("Loaded")).toBeTruthy();
  });
  it("Print2PhotoCroppedRow", () => {
    const { rerender } = render(<Print2PhotoCroppedRow />);
    expect(screen.getByText("Not cropped")).toBeTruthy();
    rerender(<Print2PhotoCroppedRow cropped />);
    expect(screen.getByText("Cropped")).toBeTruthy();
  });
  it("Print2ColourProfileRow", () => {
    const { rerender } = render(<Print2ColourProfileRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<Print2ColourProfileRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("Print2ResolutionCheckedRow", () => {
    const { rerender } = render(<Print2ResolutionCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<Print2ResolutionCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("Print2BorderAddedRow", () => {
    const { rerender } = render(<Print2BorderAddedRow />);
    expect(screen.getByText("Not added")).toBeTruthy();
    rerender(<Print2BorderAddedRow added />);
    expect(screen.getByText("Added")).toBeTruthy();
  });
  it("Print2CanvasStretchedRow", () => {
    const { rerender } = render(<Print2CanvasStretchedRow />);
    expect(screen.getByText("Not stretched")).toBeTruthy();
    rerender(<Print2CanvasStretchedRow stretched />);
    expect(screen.getByText("Stretched")).toBeTruthy();
  });
  it("Print2FrameFittedRow", () => {
    const { rerender } = render(<Print2FrameFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<Print2FrameFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("Print2UploadReceivedRow", () => {
    const { rerender } = render(<Print2UploadReceivedRow />);
    expect(screen.getByText("Waiting")).toBeTruthy();
    rerender(<Print2UploadReceivedRow received />);
    expect(screen.getByText("Received")).toBeTruthy();
  });
  it("Print2ProofApprovedRow", () => {
    const { rerender } = render(<Print2ProofApprovedRow />);
    expect(screen.getByText("Not approved")).toBeTruthy();
    rerender(<Print2ProofApprovedRow approved />);
    expect(screen.getByText("Approved")).toBeTruthy();
  });
  it("Print2RedEyeFixedRow", () => {
    const { rerender } = render(<Print2RedEyeFixedRow />);
    expect(screen.getByText("Not fixed")).toBeTruthy();
    rerender(<Print2RedEyeFixedRow fixed />);
    expect(screen.getByText("Fixed")).toBeTruthy();
  });
  it("Print2PassportPhotoRow", () => {
    const { rerender } = render(<Print2PassportPhotoRow />);
    expect(screen.getByText("Not taken")).toBeTruthy();
    rerender(<Print2PassportPhotoRow taken />);
    expect(screen.getByText("Taken")).toBeTruthy();
  });
  it("Print2ReprintQueuedRow", () => {
    const { rerender } = render(<Print2ReprintQueuedRow />);
    expect(screen.getByText("Not queued")).toBeTruthy();
    rerender(<Print2ReprintQueuedRow queued />);
    expect(screen.getByText("Queued")).toBeTruthy();
  });
});
