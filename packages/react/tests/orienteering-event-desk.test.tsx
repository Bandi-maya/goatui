import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { OrienteeringMapsBaggedRow } from "../src/components/orienteering-maps-bagged-row";
import { OrienteeringControlCardIssuedRow } from "../src/components/orienteering-control-card-issued-row";
import { OrienteeringCompassBorrowedRow } from "../src/components/orienteering-compass-borrowed-row";
import { OrienteeringCourseChosenRow } from "../src/components/orienteering-course-chosen-row";
import { OrienteeringStartTimeAllocatedRow } from "../src/components/orienteering-start-time-allocated-row";
import { OrienteeringBibPinnedRow } from "../src/components/orienteering-bib-pinned-row";
import { OrienteeringControlFlagsHungRow } from "../src/components/orienteering-control-flags-hung-row";
import { OrienteeringFinishChuteSetRow } from "../src/components/orienteering-finish-chute-set-row";
import { OrienteeringDownloadLaptopReadyRow } from "../src/components/orienteering-download-laptop-ready-row";
import { OrienteeringResultsBoardPostedRow } from "../src/components/orienteering-results-board-posted-row";
import { OrienteeringCarParkMarshalPlacedRow } from "../src/components/orienteering-car-park-marshal-placed-row";
import { OrienteeringHydrationTableSetRow } from "../src/components/orienteering-hydration-table-set-row";

describe("windscreen repair workshop desk", () => {
  it("OrienteeringMapsBaggedRow", () => {
    const { rerender } = render(<OrienteeringMapsBaggedRow />);
    expect(screen.getByText("Not bagged")).toBeTruthy();
    rerender(<OrienteeringMapsBaggedRow bagged />);
    expect(screen.getByText("Bagged")).toBeTruthy();
  });
  it("OrienteeringControlCardIssuedRow", () => {
    const { rerender } = render(<OrienteeringControlCardIssuedRow />);
    expect(screen.getByText("Not issued")).toBeTruthy();
    rerender(<OrienteeringControlCardIssuedRow issued />);
    expect(screen.getByText("Issued")).toBeTruthy();
  });
  it("OrienteeringCompassBorrowedRow", () => {
    const { rerender } = render(<OrienteeringCompassBorrowedRow />);
    expect(screen.getByText("Not borrowed")).toBeTruthy();
    rerender(<OrienteeringCompassBorrowedRow borrowed />);
    expect(screen.getByText("Borrowed")).toBeTruthy();
  });
  it("OrienteeringCourseChosenRow", () => {
    const { rerender } = render(<OrienteeringCourseChosenRow />);
    expect(screen.getByText("Not chosen")).toBeTruthy();
    rerender(<OrienteeringCourseChosenRow chosen />);
    expect(screen.getByText("Chosen")).toBeTruthy();
  });
  it("OrienteeringStartTimeAllocatedRow", () => {
    const { rerender } = render(<OrienteeringStartTimeAllocatedRow />);
    expect(screen.getByText("Not allocated")).toBeTruthy();
    rerender(<OrienteeringStartTimeAllocatedRow allocated />);
    expect(screen.getByText("Allocated")).toBeTruthy();
  });
  it("OrienteeringBibPinnedRow", () => {
    const { rerender } = render(<OrienteeringBibPinnedRow />);
    expect(screen.getByText("Not pinned")).toBeTruthy();
    rerender(<OrienteeringBibPinnedRow pinned />);
    expect(screen.getByText("Pinned")).toBeTruthy();
  });
  it("OrienteeringControlFlagsHungRow", () => {
    const { rerender } = render(<OrienteeringControlFlagsHungRow />);
    expect(screen.getByText("Not hung")).toBeTruthy();
    rerender(<OrienteeringControlFlagsHungRow hung />);
    expect(screen.getByText("Hung")).toBeTruthy();
  });
  it("OrienteeringFinishChuteSetRow", () => {
    const { rerender } = render(<OrienteeringFinishChuteSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<OrienteeringFinishChuteSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("OrienteeringDownloadLaptopReadyRow", () => {
    const { rerender } = render(<OrienteeringDownloadLaptopReadyRow />);
    expect(screen.getByText("Not ready")).toBeTruthy();
    rerender(<OrienteeringDownloadLaptopReadyRow ready />);
    expect(screen.getByText("Ready")).toBeTruthy();
  });
  it("OrienteeringResultsBoardPostedRow", () => {
    const { rerender } = render(<OrienteeringResultsBoardPostedRow />);
    expect(screen.getByText("Not posted")).toBeTruthy();
    rerender(<OrienteeringResultsBoardPostedRow posted />);
    expect(screen.getByText("Posted")).toBeTruthy();
  });
  it("OrienteeringCarParkMarshalPlacedRow", () => {
    const { rerender } = render(<OrienteeringCarParkMarshalPlacedRow />);
    expect(screen.getByText("Not placed")).toBeTruthy();
    rerender(<OrienteeringCarParkMarshalPlacedRow placed />);
    expect(screen.getByText("Placed")).toBeTruthy();
  });
  it("OrienteeringHydrationTableSetRow", () => {
    const { rerender } = render(<OrienteeringHydrationTableSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<OrienteeringHydrationTableSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
});
