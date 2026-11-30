import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WetsuitThicknessRow } from "../src/components/wetsuit-thickness-row";
import { WetsuitSizeFittedRow } from "../src/components/wetsuit-size-fitted-row";
import { WetsuitBoardRentedRow } from "../src/components/wetsuit-board-rented-row";
import { WetsuitLeashCheckedRow } from "../src/components/wetsuit-leash-checked-row";
import { WetsuitRashVestRow } from "../src/components/wetsuit-rash-vest-row";
import { WetsuitFinsSetRow } from "../src/components/wetsuit-fins-set-row";
import { WetsuitBoardWaxedRow } from "../src/components/wetsuit-board-waxed-row";
import { WetsuitSunscreenRow } from "../src/components/wetsuit-sunscreen-row";
import { WetsuitBootsSizedRow } from "../src/components/wetsuit-boots-sized-row";
import { WetsuitSurfLessonRow } from "../src/components/wetsuit-surf-lesson-row";
import { WetsuitRackLockedRow } from "../src/components/wetsuit-rack-locked-row";
import { WetsuitDryingRackRow } from "../src/components/wetsuit-drying-rack-row";

describe("vet clinic visit", () => {
  it("WetsuitThicknessRow", () => {
    const { rerender } = render(<WetsuitThicknessRow />);
    expect(screen.getByText("Not chosen")).toBeTruthy();
    rerender(<WetsuitThicknessRow chosen />);
    expect(screen.getByText("Chosen")).toBeTruthy();
  });
  it("WetsuitSizeFittedRow", () => {
    const { rerender } = render(<WetsuitSizeFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<WetsuitSizeFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("WetsuitBoardRentedRow", () => {
    const { rerender } = render(<WetsuitBoardRentedRow />);
    expect(screen.getByText("Not rented")).toBeTruthy();
    rerender(<WetsuitBoardRentedRow rented />);
    expect(screen.getByText("Rented")).toBeTruthy();
  });
  it("WetsuitLeashCheckedRow", () => {
    const { rerender } = render(<WetsuitLeashCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<WetsuitLeashCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("WetsuitRashVestRow", () => {
    const { rerender } = render(<WetsuitRashVestRow />);
    expect(screen.getByText("Not issued")).toBeTruthy();
    rerender(<WetsuitRashVestRow issued />);
    expect(screen.getByText("Issued")).toBeTruthy();
  });
  it("WetsuitFinsSetRow", () => {
    const { rerender } = render(<WetsuitFinsSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<WetsuitFinsSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("WetsuitBoardWaxedRow", () => {
    const { rerender } = render(<WetsuitBoardWaxedRow />);
    expect(screen.getByText("Not waxed")).toBeTruthy();
    rerender(<WetsuitBoardWaxedRow waxed />);
    expect(screen.getByText("Waxed")).toBeTruthy();
  });
  it("WetsuitSunscreenRow", () => {
    const { rerender } = render(<WetsuitSunscreenRow />);
    expect(screen.getByText("Not offered")).toBeTruthy();
    rerender(<WetsuitSunscreenRow offered />);
    expect(screen.getByText("Offered")).toBeTruthy();
  });
  it("WetsuitBootsSizedRow", () => {
    const { rerender } = render(<WetsuitBootsSizedRow />);
    expect(screen.getByText("Not sized")).toBeTruthy();
    rerender(<WetsuitBootsSizedRow sized />);
    expect(screen.getByText("Sized")).toBeTruthy();
  });
  it("WetsuitSurfLessonRow", () => {
    const { rerender } = render(<WetsuitSurfLessonRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<WetsuitSurfLessonRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("WetsuitRackLockedRow", () => {
    const { rerender } = render(<WetsuitRackLockedRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<WetsuitRackLockedRow locked />);
    expect(screen.getByText("Locked")).toBeTruthy();
  });
  it("WetsuitDryingRackRow", () => {
    const { rerender } = render(<WetsuitDryingRackRow />);
    expect(screen.getByText("Not hung")).toBeTruthy();
    rerender(<WetsuitDryingRackRow hung />);
    expect(screen.getByText("Hung")).toBeTruthy();
  });
});
