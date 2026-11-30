import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LearnerMirrorCheckRow, LearnerHazardPerceptionRow, LearnerManoeuvreRow, LearnerRoundaboutRow, LearnerDualControlsRow, LearnerInsuranceCoverRow, LearnerLessonLengthRow, LearnerTestCentreRow, LearnerPhotoIdRow, LearnerEyesightCheckRow, LearnerNightDriveRow, LearnerCertificateRow } from "../src";

describe("learner rows", () => {
  it("LearnerMirrorCheckRow says Checked or Not checked", () => {
    const { rerender } = render(<LearnerMirrorCheckRow check="Left and right" checked />);
    expect(screen.getByText("Left and right")).toBeInTheDocument();
    expect(screen.getByText("Checked")).toBeInTheDocument();
    rerender(<LearnerMirrorCheckRow check="Blind spot" checked={false} />);
    expect(screen.getByText("Blind spot")).toBeInTheDocument();
    expect(screen.getByText("Not checked")).toBeInTheDocument();
  });
  it("LearnerHazardPerceptionRow says Passed or Not passed", () => {
    const { rerender } = render(<LearnerHazardPerceptionRow clip="Clip 4, cyclist" passed />);
    expect(screen.getByText("Clip 4, cyclist")).toBeInTheDocument();
    expect(screen.getByText("Passed")).toBeInTheDocument();
    rerender(<LearnerHazardPerceptionRow clip="Clip 9, van" passed={false} />);
    expect(screen.getByText("Clip 9, van")).toBeInTheDocument();
    expect(screen.getByText("Not passed")).toBeInTheDocument();
  });
  it("LearnerManoeuvreRow says Signed off or Not signed off", () => {
    const { rerender } = render(<LearnerManoeuvreRow manoeuvre="Bay park" signedOff />);
    expect(screen.getByText("Bay park")).toBeInTheDocument();
    expect(screen.getByText("Signed off")).toBeInTheDocument();
    rerender(<LearnerManoeuvreRow manoeuvre="Reverse around a corner" signedOff={false} />);
    expect(screen.getByText("Reverse around a corner")).toBeInTheDocument();
    expect(screen.getByText("Not signed off")).toBeInTheDocument();
  });
  it("LearnerRoundaboutRow says Practised or Not practised", () => {
    const { rerender } = render(<LearnerRoundaboutRow roundabout="Mini roundabout" practised />);
    expect(screen.getByText("Mini roundabout")).toBeInTheDocument();
    expect(screen.getByText("Practised")).toBeInTheDocument();
    rerender(<LearnerRoundaboutRow roundabout="Two-lane roundabout" practised={false} />);
    expect(screen.getByText("Two-lane roundabout")).toBeInTheDocument();
    expect(screen.getByText("Not practised")).toBeInTheDocument();
  });
  it("LearnerDualControlsRow says Fitted or Not fitted", () => {
    const { rerender } = render(<LearnerDualControlsRow car="Hatchback 2" fitted />);
    expect(screen.getByText("Hatchback 2")).toBeInTheDocument();
    expect(screen.getByText("Fitted")).toBeInTheDocument();
    rerender(<LearnerDualControlsRow car="Hatchback 3" fitted={false} />);
    expect(screen.getByText("Hatchback 3")).toBeInTheDocument();
    expect(screen.getByText("Not fitted")).toBeInTheDocument();
  });
  it("LearnerInsuranceCoverRow says Covered or Not covered", () => {
    const { rerender } = render(<LearnerInsuranceCoverRow policy="Learner policy" covered />);
    expect(screen.getByText("Learner policy")).toBeInTheDocument();
    expect(screen.getByText("Covered")).toBeInTheDocument();
    rerender(<LearnerInsuranceCoverRow policy="Pass Plus policy" covered={false} />);
    expect(screen.getByText("Pass Plus policy")).toBeInTheDocument();
    expect(screen.getByText("Not covered")).toBeInTheDocument();
  });
  it("LearnerLessonLengthRow says Confirmed or Not confirmed", () => {
    const { rerender } = render(<LearnerLessonLengthRow length="90 minutes" confirmed />);
    expect(screen.getByText("90 minutes")).toBeInTheDocument();
    expect(screen.getByText("Confirmed")).toBeInTheDocument();
    rerender(<LearnerLessonLengthRow length="60 minutes" confirmed={false} />);
    expect(screen.getByText("60 minutes")).toBeInTheDocument();
    expect(screen.getByText("Not confirmed")).toBeInTheDocument();
  });
  it("LearnerTestCentreRow says Booked or Not booked", () => {
    const { rerender } = render(<LearnerTestCentreRow centre="Northgate centre" booked />);
    expect(screen.getByText("Northgate centre")).toBeInTheDocument();
    expect(screen.getByText("Booked")).toBeInTheDocument();
    rerender(<LearnerTestCentreRow centre="Eastside centre" booked={false} />);
    expect(screen.getByText("Eastside centre")).toBeInTheDocument();
    expect(screen.getByText("Not booked")).toBeInTheDocument();
  });
  it("LearnerPhotoIdRow says Seen or Not seen", () => {
    const { rerender } = render(<LearnerPhotoIdRow document="Passport" seen />);
    expect(screen.getByText("Passport")).toBeInTheDocument();
    expect(screen.getByText("Seen")).toBeInTheDocument();
    rerender(<LearnerPhotoIdRow document="Student card" seen={false} />);
    expect(screen.getByText("Student card")).toBeInTheDocument();
    expect(screen.getByText("Not seen")).toBeInTheDocument();
  });
  it("LearnerEyesightCheckRow says Passed or Not passed", () => {
    const { rerender } = render(<LearnerEyesightCheckRow check="Number plate, 20 m" passed />);
    expect(screen.getByText("Number plate, 20 m")).toBeInTheDocument();
    expect(screen.getByText("Passed")).toBeInTheDocument();
    rerender(<LearnerEyesightCheckRow check="Number plate, 25 m" passed={false} />);
    expect(screen.getByText("Number plate, 25 m")).toBeInTheDocument();
    expect(screen.getByText("Not passed")).toBeInTheDocument();
  });
  it("LearnerNightDriveRow says Done or Not done", () => {
    const { rerender } = render(<LearnerNightDriveRow drive="Dusk, 45 minutes" done />);
    expect(screen.getByText("Dusk, 45 minutes")).toBeInTheDocument();
    expect(screen.getByText("Done")).toBeInTheDocument();
    rerender(<LearnerNightDriveRow drive="Dark, 30 minutes" done={false} />);
    expect(screen.getByText("Dark, 30 minutes")).toBeInTheDocument();
    expect(screen.getByText("Not done")).toBeInTheDocument();
  });
  it("LearnerCertificateRow says Issued or Not issued", () => {
    const { rerender } = render(<LearnerCertificateRow certificate="Course certificate" issued />);
    expect(screen.getByText("Course certificate")).toBeInTheDocument();
    expect(screen.getByText("Issued")).toBeInTheDocument();
    rerender(<LearnerCertificateRow certificate="Pass Plus certificate" issued={false} />);
    expect(screen.getByText("Pass Plus certificate")).toBeInTheDocument();
    expect(screen.getByText("Not issued")).toBeInTheDocument();
  });
});
