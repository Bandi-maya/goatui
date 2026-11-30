import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ApplicationReferenceStatusRow, ProposalSummaryRow, SiteLocationRow, DocumentsListRow, DecisionDateRow, ObjectionCountRow, ConsultationEventRow, ConditionsListRow, NoticePostedRow, PlanningWardParishRow, DecisionRouteRow, SiteAreaDimensionsRow } from "../src";

describe("planning rows", () => {
  it("ApplicationReferenceStatusRow says status in words", () => {
    const { rerender } = render(<ApplicationReferenceStatusRow reference="PA/1" status="underReview" />);
    expect(screen.getByText("Under review")).toBeInTheDocument();
    expect(screen.getByText("PA/1")).toBeInTheDocument();
    rerender(<ApplicationReferenceStatusRow reference="PA/1" status="withdrawn" />);
    expect(screen.getByText("Withdrawn")).toBeInTheDocument();
  });
  it("ProposalSummaryRow shows summary and applicant", () => {
    render(<ProposalSummaryRow summary="Rear extension" applicant="Mr A" />);
    expect(screen.getByText("Rear extension")).toBeInTheDocument();
    expect(screen.getByText(/Mr A/)).toBeInTheDocument();
  });
  it("SiteLocationRow shows address and ward", () => {
    render(<SiteLocationRow address="14 Mill Lane" ward="Riverside" />);
    expect(screen.getByText("14 Mill Lane")).toBeInTheDocument();
    expect(screen.getByText("Riverside")).toBeInTheDocument();
  });
  it("DocumentsListRow shows count and names", () => {
    render(<DocumentsListRow documents={[{ name: "Site plan", kind: "PDF" }, { name: "Elevations" }]} />);
    expect(screen.getByText("Documents · 2")).toBeInTheDocument();
    expect(screen.getByText("Site plan")).toBeInTheDocument();
  });
  it("DecisionDateRow says Expected or Decision made", () => {
    const { rerender } = render(<DecisionDateRow date="12 Mar" made={false} />);
    expect(screen.getByText("Expected")).toBeInTheDocument();
    rerender(<DecisionDateRow date="12 Mar" made />);
    expect(screen.getByText("Decision made")).toBeInTheDocument();
  });
  it("ObjectionCountRow shows counts as given", () => {
    render(<ObjectionCountRow objections={1} support={3} />);
    expect(screen.getByText("1 objection")).toBeInTheDocument();
    expect(screen.getByText("3 in support")).toBeInTheDocument();
  });
  it("ConsultationEventRow shows event, time and venue", () => {
    render(<ConsultationEventRow event="Drop-in" when="Tue 6 pm" venue="Hall" />);
    expect(screen.getByText("Drop-in")).toBeInTheDocument();
    expect(screen.getByText("Tue 6 pm")).toBeInTheDocument();
    expect(screen.getByText("Hall")).toBeInTheDocument();
  });
  it("ConditionsListRow numbers conditions", () => {
    render(<ConditionsListRow conditions={["One", "Two"]} />);
    expect(screen.getByText("Conditions · 2")).toBeInTheDocument();
    expect(screen.getByText("2.")).toBeInTheDocument();
  });
  it("NoticePostedRow says Posted or Not yet posted", () => {
    const { rerender } = render(<NoticePostedRow posted where="Lamp post" />);
    expect(screen.getByText("Posted")).toBeInTheDocument();
    rerender(<NoticePostedRow posted={false} />);
    expect(screen.getByText("Not yet posted")).toBeInTheDocument();
  });
  it("PlanningWardParishRow shows ward and parish", () => {
    render(<PlanningWardParishRow ward="Riverside" parish="Oakby" />);
    expect(screen.getByText("Riverside")).toBeInTheDocument();
    expect(screen.getByText("Oakby")).toBeInTheDocument();
  });
  it("DecisionRouteRow says the route", () => {
    const { rerender } = render(<DecisionRouteRow route="officer" />);
    expect(screen.getByText("Officer decision")).toBeInTheDocument();
    rerender(<DecisionRouteRow route="committee" />);
    expect(screen.getByText("Committee decision")).toBeInTheDocument();
  });
  it("SiteAreaDimensionsRow shows area and frontage", () => {
    render(<SiteAreaDimensionsRow area="420 sq m" frontage="12 m" label="Plot" />);
    expect(screen.getByText("420 sq m")).toBeInTheDocument();
    expect(screen.getByText("Frontage 12 m")).toBeInTheDocument();
    expect(screen.getByText("Plot")).toBeInTheDocument();
  });
});
