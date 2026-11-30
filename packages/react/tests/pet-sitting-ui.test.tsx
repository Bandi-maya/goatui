import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  WalkRequestRow,
  PetSitterKeyHandoffRow,
  WalkPhotoUpdateRow,
  PetQuirksRow,
  PottyBreakScheduleRow,
  RainyDayPlanRow,
  HouseSitterNoteRow,
  SoloWalkPreferenceRow,
  BackupWalkerRow,
  WeatherWalkCutoffRow,
  GateAccessNoteRow,
  DropInCatVisitRow,
} from "../src";

describe("pet sitting and dog walking UI", () => {
  it("WalkRequestRow picks a length and sends", () => {
    const onRequest = vi.fn();
    render(<WalkRequestRow onRequest={onRequest} />);
    fireEvent.click(screen.getByRole("radio", { name: "45 min" }));
    fireEvent.click(screen.getByRole("button", { name: /request this walk/i }));
    expect(onRequest).toHaveBeenCalledWith(45);
    expect(screen.getByText(/45 min, tomorrow/i)).toBeInTheDocument();
  });

  it("PetSitterKeyHandoffRow moves the keys", () => {
    const onChange = vi.fn();
    render(<PetSitterKeyHandoffRow onChange={onChange} />);
    expect(screen.getByText("With you")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /hand keys to sitter/i }));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByText(/confirmed the handoff/i)).toBeInTheDocument();
  });

  it("WalkPhotoUpdateRow marks the photo seen", () => {
    render(<WalkPhotoUpdateRow />);
    expect(screen.getByText(/good stick at the park/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /mark as seen/i }));
    expect(screen.getByText(/knows you saw/i)).toBeInTheDocument();
  });

  it("PetQuirksRow shares the quirks", () => {
    const onSave = vi.fn();
    render(<PetQuirksRow onSave={onSave} />);
    expect(screen.getByText(/scared of skateboards/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /share with walker/i }));
    expect(onSave).toHaveBeenCalled();
    expect(screen.getByText(/before every walk/i)).toBeInTheDocument();
  });

  it("PottyBreakScheduleRow skips a break", () => {
    render(<PottyBreakScheduleRow />);
    fireEvent.click(screen.getAllByRole("button", { name: /skip today/i })[1]);
    expect(screen.getByText(/1 break off today/i)).toBeInTheDocument();
  });

  it("RainyDayPlanRow is a real radiogroup", () => {
    const onChange = vi.fn();
    render(<RainyDayPlanRow onChange={onChange} />);
    expect(screen.getByRole("radio", { name: /short walk/i })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: /indoor play/i }));
    expect(onChange).toHaveBeenCalledWith("indoor");
    expect(screen.getByText(/indoor play instead. applies/i)).toBeInTheDocument();
  });

  it("HouseSitterNoteRow expands one note", () => {
    render(<HouseSitterNoteRow />);
    fireEvent.click(screen.getByRole("button", { name: /plants/i }));
    expect(screen.getAllByText(/water the ferns wednesday/i).length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: /plants/i })).toHaveAttribute("aria-expanded", "true");
  });

  it("SoloWalkPreferenceRow switches to pack walks", () => {
    const onChange = vi.fn();
    render(<SoloWalkPreferenceRow onChange={onChange} />);
    const sw = screen.getByRole("switch", { name: /solo walks only/i });
    fireEvent.click(sw);
    expect(onChange).toHaveBeenCalledWith(false);
    expect(screen.getByText(/pack of up to three/i)).toBeInTheDocument();
  });

  it("BackupWalkerRow approves the backup", () => {
    render(<BackupWalkerRow />);
    expect(screen.getByText(/6 times/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /approve as backup/i }));
    expect(screen.getByText(/can pick up walks/i)).toBeInTheDocument();
  });

  it("WeatherWalkCutoffRow turns off", () => {
    render(<WeatherWalkCutoffRow />);
    expect(screen.getByText(/not charged for cut days/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: /weather cutoffs/i }));
    expect(screen.getByText(/any weather/i)).toBeInTheDocument();
  });

  it("GateAccessNoteRow reveals the code", () => {
    render(<GateAccessNoteRow />);
    expect(screen.getByText(/code hidden/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /preview as sitter/i }));
    expect(screen.getByText(/keypad 1187/i)).toBeInTheDocument();
  });

  it("DropInCatVisitRow books the drop-in", () => {
    render(<DropInCatVisitRow />);
    expect(screen.getByText(/scoop the litter/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /book a drop-in/i }));
    expect(screen.getByText(/photo when the sitter is in/i)).toBeInTheDocument();
  });
});
