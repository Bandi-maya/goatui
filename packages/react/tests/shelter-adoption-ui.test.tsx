import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  BehaviourAssessmentRow,
  DaysInShelterChip,
  QuarantineHoldRow,
  SpayNeuterStatusChip,
  TransferPartnerRow,
  OvernightFosterTrialRow,
  BondedPairAdoptionRow,
  RescueTransportLegRow,
  EnrichmentRotationRow,
  AdoptionEventDayRow,
  PetBioEditorRow,
  HomeCheckResultRow,
} from "../src";

describe("pet adoption shelter UI", () => {
  it("BehaviourAssessmentRow cycles a trait rating", () => {
    const onAssess = vi.fn();
    render(<BehaviourAssessmentRow onAssess={onAssess} />);
    expect(screen.getByText("In progress")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /kids: not sure/i }));
    expect(onAssess).toHaveBeenCalledWith("Kids", "yes");
    expect(screen.getByText(/profile can go live/i)).toBeInTheDocument();
  });

  it("DaysInShelterChip opens its long-stay detail", () => {
    render(<DaysInShelterChip />);
    fireEvent.click(screen.getByRole("button", { name: /47 days in shelter/i }));
    expect(screen.getByText(/featured slot on fridays/i)).toBeInTheDocument();
  });

  it("QuarantineHoldRow advances days then releases", () => {
    const onRelease = vi.fn();
    render(<QuarantineHoldRow onRelease={onRelease} />);
    fireEvent.click(screen.getByRole("button", { name: /mark day passed/i }));
    fireEvent.click(screen.getByRole("button", { name: /mark day passed/i }));
    fireEvent.click(screen.getByRole("button", { name: /mark day passed/i }));
    fireEvent.click(screen.getByRole("button", { name: /release to floor/i }));
    expect(onRelease).toHaveBeenCalled();
    expect(screen.getByText(/adopters can meet them now/i)).toBeInTheDocument();
  });

  it("SpayNeuterStatusChip opens its surgery detail", () => {
    render(<SpayNeuterStatusChip />);
    fireEvent.click(screen.getByRole("button", { name: /surgery scheduled/i }));
    expect(screen.getByText(/partner clinic/i)).toBeInTheDocument();
  });

  it("TransferPartnerRow confirms the transfer", () => {
    const onConfirm = vi.fn();
    render(<TransferPartnerRow onConfirm={onConfirm} />);
    fireEvent.click(screen.getByRole("button", { name: /confirm the transfer/i }));
    expect(onConfirm).toHaveBeenCalled();
    expect(screen.getByText(/records travel with the pet/i)).toBeInTheDocument();
  });

  it("OvernightFosterTrialRow logs the trial report", () => {
    const onReport = vi.fn();
    render(<OvernightFosterTrialRow onReport={onReport} />);
    fireEvent.click(screen.getByRole("button", { name: /log the trial report/i }));
    expect(onReport).toHaveBeenCalled();
    expect(screen.getByText(/slept through/i)).toBeInTheDocument();
  });

  it("BondedPairAdoptionRow starts a joint application", () => {
    const onStart = vi.fn();
    render(<BondedPairAdoptionRow onStart={onStart} />);
    fireEvent.click(screen.getByRole("button", { name: /start a joint application/i }));
    expect(onStart).toHaveBeenCalled();
    expect(screen.getByText(/one home, two animals/i)).toBeInTheDocument();
  });

  it("RescueTransportLegRow fills the driver", () => {
    const onVolunteer = vi.fn();
    render(<RescueTransportLegRow onVolunteer={onVolunteer} />);
    fireEvent.click(screen.getByRole("button", { name: /drive this leg/i }));
    expect(onVolunteer).toHaveBeenCalled();
    expect(screen.getByText(/route sheet goes out/i)).toBeInTheDocument();
  });

  it("EnrichmentRotationRow marks the rotation done", () => {
    const onRotate = vi.fn();
    render(<EnrichmentRotationRow onRotate={onRotate} />);
    fireEvent.click(screen.getByRole("button", { name: /mark rotated/i }));
    expect(onRotate).toHaveBeenCalled();
    expect(screen.getByText(/wash the old toy/i)).toBeInTheDocument();
  });

  it("AdoptionEventDayRow counts the RSVP", () => {
    const onRsvp = vi.fn();
    render(<AdoptionEventDayRow onRsvp={onRsvp} />);
    expect(screen.getByText(/6 pets attending/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /count me in/i }));
    expect(onRsvp).toHaveBeenCalledWith(7);
    expect(screen.getByText(/7 pets attending, you are helping/i)).toBeInTheDocument();
  });

  it("PetBioEditorRow counts characters and publishes", () => {
    const onPublish = vi.fn();
    render(<PetBioEditorRow onPublish={onPublish} />);
    expect(screen.getByText(/56\/140/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /publish bio/i }));
    expect(onPublish).toHaveBeenCalledWith("Gentle, house-trained, and convinced every couch is his.");
    expect(screen.getByText(/published to the kennel card/i)).toBeInTheDocument();
  });

  it("HomeCheckResultRow approves the home", () => {
    const onApprove = vi.fn();
    render(<HomeCheckResultRow onApprove={onApprove} />);
    fireEvent.click(screen.getByRole("button", { name: /approve the home/i }));
    expect(onApprove).toHaveBeenCalled();
    expect(screen.getByText(/moves to the final step/i)).toBeInTheDocument();
  });
});
