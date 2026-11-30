import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { FeedingTimeTile } from "../src/components/feeding-time-tile";
import { VetVisitCard } from "../src/components/vet-visit-card";
import { PetWeightTile } from "../src/components/pet-weight-tile";
import { PetProfileHeader } from "../src/components/pet-profile-header";
import { WalkSummaryTile } from "../src/components/walk-summary-tile";
import { GroomingAppointmentRow } from "../src/components/grooming-appointment-row";
import { AdoptablePetCard } from "../src/components/adoptable-pet-card";
import { LostPetBanner } from "../src/components/lost-pet-banner";
import { SitterBookingRow } from "../src/components/sitter-booking-row";
import { TreatBudgetMeter } from "../src/components/treat-budget-meter";
import { MicrochipIdCard } from "../src/components/microchip-id-card";
import { AdoptionChecklistRow } from "../src/components/adoption-checklist-row";

describe("Pet care UI", () => {
  it("FeedingTimeTile: portion stepper", () => {
    const onChange = vi.fn();
    render(<FeedingTimeTile defaultValue={120} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "More food per meal" }));
    expect(onChange).toHaveBeenCalledWith(130);
    expect(screen.getByText("7:30")).toBeInTheDocument();
  });
  it("VetVisitCard: reason, vet and follow-up", () => {
    render(<VetVisitCard reason="Dental scale" vet="Dr. Rao" followUp="6 months" />);
    expect(screen.getByText(/Dental scale/)).toBeInTheDocument();
    expect(screen.getByText(/6 months/)).toBeInTheDocument();
  });
  it("PetWeightTile: in-range badge", () => {
    render(<PetWeightTile readings={[26]} idealMin={23} idealMax={25} />);
    expect(screen.getByText("Out of range")).toBeInTheDocument();
  });
  it("PetProfileHeader: name, breed and chips", () => {
    render(<PetProfileHeader name="Bruno" breed="Golden Retriever" chips={["Microchipped"]} />);
    expect(screen.getByText("Bruno")).toBeInTheDocument();
    expect(screen.getByText("Microchipped")).toBeInTheDocument();
  });
  it("WalkSummaryTile: goal progress", () => {
    render(<WalkSummaryTile minutesToday={45} goalMin={60} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "45");
  });
  it("GroomingAppointmentRow: slot and price", () => {
    render(<GroomingAppointmentRow service="Full groom" price="Rs 1,800" time="10:00" />);
    expect(screen.getByText("Full groom")).toBeInTheDocument();
    expect(screen.getByText("Rs 1,800")).toBeInTheDocument();
  });
  it("AdoptablePetCard: traits and apply", () => {
    const onApply = vi.fn();
    render(<AdoptablePetCard name="Milo" traits={["Playful"]} onApply={onApply} />);
    fireEvent.click(screen.getByRole("button", { name: "Apply to adopt Milo" }));
    expect(onApply).toHaveBeenCalled();
  });
  it("LostPetBanner: alert and report sighting", () => {
    const onReportSighting = vi.fn();
    render(<LostPetBanner petName="Bruno" lastSeen="HSR, 6 PM" onReportSighting={onReportSighting} />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Report a sighting" }));
    expect(onReportSighting).toHaveBeenCalled();
  });
  it("SitterBookingRow: status and dates", () => {
    render(<SitterBookingRow sitter="Divya Menon" status="confirmed" nights={4} />);
    expect(screen.getByText("confirmed")).toBeInTheDocument();
    expect(screen.getByText(/4 nights/)).toBeInTheDocument();
  });
  it("TreatBudgetMeter: segments and disabled at zero", () => {
    render(<TreatBudgetMeter given={5} allowance={5} onGiveTreat={() => {}} />);
    expect(screen.getByText("0 left today")).toHaveClass("text-destructive");
    expect(screen.getByRole("button", { name: "Give a treat" })).toBeDisabled();
  });
  it("MicrochipIdCard: copy fires with id", () => {
    const onCopy = vi.fn();
    render(<MicrochipIdCard chipId="981 020 004 521 337" onCopy={onCopy} />);
    fireEvent.click(screen.getByRole("button", { name: /Copy microchip ID/ }));
    expect(onCopy).toHaveBeenCalledWith("981 020 004 521 337");
  });
  it("AdoptionChecklistRow: states render", () => {
    render(<AdoptionChecklistRow step="Home visit" state="current" />);
    expect(screen.getByText("Home visit")).toBeInTheDocument();
    expect(screen.getByText("current")).toBeInTheDocument();
  });
});
