import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  ActivitySignupSlotRow,
  CarpoolRotationRow,
  LostPropertyClaimRow,
  SnackAllergyNoteRow,
  AbsenceReportRow,
  SupplyDropOffRow,
  PickupLaneQueueTile,
  ChaperoneDutyRow,
  MedicationHandoffRow,
  PlaydateHandoffRow,
  EmergencyContactUpdateRow,
  ClassPartyContributionRow,
} from "../src";

describe("kids school pickup and after-school UI", () => {
  it("ActivitySignupSlotRow signs up and frees the spot back", () => {
    const onChange = vi.fn();
    render(<ActivitySignupSlotRow onChange={onChange} />);
    expect(screen.getByText(/4 spots left/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Sign up" }));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByText(/3 spots left/i)).toBeInTheDocument();
    expect(screen.getByText(/pickup plan/i)).toBeInTheDocument();
  });

  it("CarpoolRotationRow sends a swap request", () => {
    render(<CarpoolRotationRow />);
    expect(screen.getByText(/you drive/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /ask to swap a week/i }));
    expect(screen.getByText(/other parents got your swap request/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /swap requested/i })).toBeDisabled();
  });

  it("LostPropertyClaimRow claims the bottle", () => {
    render(<LostPropertyClaimRow />);
    expect(screen.getByText(/blue water bottle/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /this is ours/i }));
    expect(screen.getByText(/held at the front desk/i)).toBeInTheDocument();
  });

  it("SnackAllergyNoteRow toggles allergies and saves", () => {
    const onSave = vi.fn();
    render(<SnackAllergyNoteRow onSave={onSave} />);
    expect(screen.getByText(/nuts noted so far/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Dairy" }));
    fireEvent.click(screen.getByRole("button", { name: /save note/i }));
    expect(onSave).toHaveBeenCalledWith(["Nuts", "Dairy"]);
    expect(screen.getByText(/on file with sample teacher/i)).toBeInTheDocument();
  });

  it("AbsenceReportRow needs a reason before sending", () => {
    const onReport = vi.fn();
    render(<AbsenceReportRow onReport={onReport} />);
    expect(screen.getByRole("button", { name: /notify the school/i })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Ill" }));
    fireEvent.click(screen.getByRole("button", { name: /notify the school/i }));
    expect(onReport).toHaveBeenCalledWith("Ill");
    expect(screen.getByText(/explained absence/i)).toBeInTheDocument();
  });

  it("SupplyDropOffRow logs the drop-off", () => {
    render(<SupplyDropOffRow />);
    expect(screen.getByText(/reading glasses/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /i dropped it off/i }));
    expect(screen.getByText(/reaches the classroom next break/i)).toBeInTheDocument();
  });

  it("PickupLaneQueueTile moves you to the front", () => {
    render(<PickupLaneQueueTile />);
    expect(screen.getByText(/cars ahead, about 4 min/i)).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /i'm in the lane/i }));
    expect(screen.getByText(/walking out to the gate/i)).toBeInTheDocument();
  });

  it("ChaperoneDutyRow volunteers and fills a slot", () => {
    render(<ChaperoneDutyRow />);
    expect(screen.getByText(/2 more needed/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /count me in/i }));
    expect(screen.getByText(/1 more needed/i)).toBeInTheDocument();
    expect(screen.getByText(/on the list/i)).toBeInTheDocument();
  });

  it("MedicationHandoffRow logs the nurse handoff", () => {
    render(<MedicationHandoffRow />);
    expect(screen.getByText(/one puff before pe/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /hand to the nurse/i }));
    expect(screen.getByText(/signed for it/i)).toBeInTheDocument();
  });

  it("PlaydateHandoffRow confirms both sides", () => {
    render(<PlaydateHandoffRow />);
    expect(screen.getByText(/waiting on you/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /confirm the handoff/i }));
    expect(screen.getByText(/both families confirmed/i)).toBeInTheDocument();
  });

  it("EmergencyContactUpdateRow verifies each contact", () => {
    render(<EmergencyContactUpdateRow />);
    expect(screen.getByText(/0 of 2 verified/i)).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: /still right/i })[0]);
    expect(screen.getByText(/1 of 2 verified/i)).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: /still right/i })[0]);
    expect(screen.getByText(/all contacts verified/i)).toBeInTheDocument();
  });

  it("ClassPartyContributionRow claims items", () => {
    const onClaim = vi.fn();
    render(<ClassPartyContributionRow onClaim={onClaim} />);
    expect(screen.getByText(/sample parent rao/i)).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: /i'll bring it/i })[0]);
    expect(onClaim).toHaveBeenCalledWith("plates");
    expect(screen.getByText(/bringing 1 thing/i)).toBeInTheDocument();
  });
});
