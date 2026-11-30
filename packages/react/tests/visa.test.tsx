import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ApplicationTypeRow, PhotoSpecCheckRow, BiometricsAppointmentRow, FeePaidRow, ValidityDatesRow, EntryConditionsRow, TravelHistoryRow, DocumentCopiesCountRow, SubmissionMethodRow, NameAsPrintedRow, IssuingAuthorityRow, SupportingLetterRow } from "../src";

describe("visa rows", () => {
  it("ApplicationTypeRow says the route", () => {
    const { rerender } = render(<ApplicationTypeRow applicationType="Adult passport" route="renewal" />);
    expect(screen.getByText("Renewal")).toBeInTheDocument();
    rerender(<ApplicationTypeRow applicationType="Adult passport" route="new" />);
    expect(screen.getByText("New")).toBeInTheDocument();
  });
  it("PhotoSpecCheckRow says Met or Not met", () => {
    render(<PhotoSpecCheckRow checks={[{ name: "Plain background", met: true }, { name: "No glasses", met: false }]} />);
    expect(screen.getByText("Photo checks · 1 of 2 met")).toBeInTheDocument();
    expect(screen.getByText("Met")).toBeInTheDocument();
    expect(screen.getByText("Not met")).toBeInTheDocument();
  });
  it("BiometricsAppointmentRow says Booked or Not booked", () => {
    const { rerender } = render(<BiometricsAppointmentRow when="4 Mar" location="City" booked />);
    expect(screen.getByText("Booked")).toBeInTheDocument();
    rerender(<BiometricsAppointmentRow when="4 Mar" booked={false} />);
    expect(screen.getByText("Not booked")).toBeInTheDocument();
  });
  it("FeePaidRow says Paid or Unpaid", () => {
    const { rerender } = render(<FeePaidRow amount="$120.00" paid />);
    expect(screen.getByText("$120.00")).toBeInTheDocument();
    expect(screen.getByText("Paid")).toBeInTheDocument();
    rerender(<FeePaidRow amount="$120.00" paid={false} />);
    expect(screen.getByText("Unpaid")).toBeInTheDocument();
  });
  it("ValidityDatesRow shows dates as given", () => {
    render(<ValidityDatesRow from="1 Jan 2027" to="31 Dec 2036" />);
    expect(screen.getByText(/1 Jan 2027/)).toBeInTheDocument();
  });
  it("EntryConditionsRow numbers conditions", () => {
    render(<EntryConditionsRow conditions={["A", "B"]} />);
    expect(screen.getByText("Entry conditions · 2")).toBeInTheDocument();
    expect(screen.getByText("2.")).toBeInTheDocument();
  });
  it("TravelHistoryRow lists trips", () => {
    render(<TravelHistoryRow trips={[{ place: "Lisbon", dates: "May 2025" }]} />);
    expect(screen.getByText("Lisbon")).toBeInTheDocument();
    expect(screen.getByText("May 2025")).toBeInTheDocument();
  });
  it("DocumentCopiesCountRow says Complete or number short", () => {
    const { rerender } = render(<DocumentCopiesCountRow required={2} supplied={1} />);
    expect(screen.getByText("1 short")).toBeInTheDocument();
    rerender(<DocumentCopiesCountRow required={2} supplied={2} />);
    expect(screen.getByText("Complete")).toBeInTheDocument();
  });
  it("SubmissionMethodRow says the method", () => {
    const { rerender } = render(<SubmissionMethodRow method="post" />);
    expect(screen.getByText("By post")).toBeInTheDocument();
    rerender(<SubmissionMethodRow method="inPerson" />);
    expect(screen.getByText("In person")).toBeInTheDocument();
  });
  it("NameAsPrintedRow says Matches or Differs", () => {
    const { rerender } = render(<NameAsPrintedRow name="A. Example" matches />);
    expect(screen.getByText("Matches")).toBeInTheDocument();
    rerender(<NameAsPrintedRow name="A. Exemple" matches={false} />);
    expect(screen.getByText("Differs")).toBeInTheDocument();
  });
  it("IssuingAuthorityRow shows office and country", () => {
    render(<IssuingAuthorityRow office="Regional office" country="Exampleland" />);
    expect(screen.getByText("Regional office")).toBeInTheDocument();
    expect(screen.getByText("Exampleland")).toBeInTheDocument();
  });
  it("SupportingLetterRow says Received or Not yet received", () => {
    const { rerender } = render(<SupportingLetterRow received from="Employer" />);
    expect(screen.getByText("Received")).toBeInTheDocument();
    rerender(<SupportingLetterRow received={false} />);
    expect(screen.getByText("Not yet received")).toBeInTheDocument();
  });
});
