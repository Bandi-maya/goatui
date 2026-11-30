import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  MedBlisterStripRow,
  PanicButtonCard,
  EmergencyMedIdCard,
  AdlSupportGrid,
  PainScaleSelectorRow,
  RoutineClockCard,
  MemoryPromptCard,
  EscalationChainRow,
  FamilyCallRosterRow,
  WanderingSafeZoneCard,
  VisitGapCard,
  AirQualityAdvisoryTile,
} from "../src";

describe("elderly care & caregiver coordination components", () => {
  it("MedBlisterStripRow presses an upcoming bubble", () => {
    const onTake = vi.fn();
    render(<MedBlisterStripRow onTake={onTake} />);
    expect(screen.getByText("4/7 taken")).toBeInTheDocument();
    expect(screen.getByText("missed")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /mark sat dose taken/i }));
    expect(onTake).toHaveBeenCalledWith(
      expect.objectContaining({ id: "sat", status: "upcoming" })
    );
    expect(screen.getByText("5/7 taken")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /sat dose taken/i })).toBeDisabled();
  });

  it("PanicButtonCard arms and cancels", () => {
    render(<PanicButtonCard />);
    fireEvent.click(screen.getByRole("button", { name: "SOS" }));
    expect(screen.getByRole("timer")).toHaveTextContent("5");
    expect(screen.getByText(/alerting 4 care circle members/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /cancel, false alarm/i }));
    expect(screen.getByRole("button", { name: "SOS" })).toBeInTheDocument();
  });

  it("EmergencyMedIdCard reveals the full ID", () => {
    render(<EmergencyMedIdCard />);
    expect(screen.getByText("Sample Rao")).toBeInTheDocument();
    expect(screen.getByText("B+")).toBeInTheDocument();
    expect(screen.queryByText("Penicillin")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /show full id/i }));
    expect(screen.getByText("Penicillin")).toBeInTheDocument();
    expect(screen.getByText(/ravi \(son\) · \+91 98000 12345/i)).toBeInTheDocument();
  });

  it("AdlSupportGrid cycles a support level", () => {
    const onChange = vi.fn();
    render(<AdlSupportGrid onChange={onChange} />);
    const eating = screen.getByRole("button", { name: /eating: independent/i });
    fireEvent.click(eating);
    expect(onChange).toHaveBeenCalledWith("Eating", 1);
    expect(
      screen.getByRole("button", { name: /eating: needs some help/i })
    ).toBeInTheDocument();
    expect(screen.getByText("Full support")).toBeInTheDocument();
  });

  it("PainScaleSelectorRow selects a level", () => {
    const onChange = vi.fn();
    render(<PainScaleSelectorRow onChange={onChange} />);
    expect(screen.getByText("4/10 · Moderate pain")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: /pain 8 out of 10/i }));
    expect(onChange).toHaveBeenCalledWith(8);
    expect(screen.getByText("8/10 · Severe pain")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: /pain 8 out of 10/i })).toHaveAttribute(
      "aria-checked",
      "true"
    );
  });

  it("RoutineClockCard spotlights an activity arc", () => {
    render(<RoutineClockCard />);
    expect(screen.getByLabelText("24 hour routine clock")).toBeInTheDocument();
    const legendBtn = screen.getByRole("button", { name: /walk with aide/i });
    fireEvent.click(legendBtn);
    expect(legendBtn).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(legendBtn);
    expect(legendBtn).toHaveAttribute("aria-pressed", "false");
  });

  it("MemoryPromptCard cycles prompts", () => {
    const onPrompt = vi.fn();
    render(<MemoryPromptCard onPrompt={onPrompt} />);
    expect(screen.getByText(/games did you play/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /next prompt/i }));
    expect(onPrompt).toHaveBeenCalledWith(
      expect.objectContaining({ topic: "Work" }),
      1
    );
    expect(screen.getByText(/railway office/i)).toBeInTheDocument();
  });

  it("EscalationChainRow marks a step reached", () => {
    render(<EscalationChainRow />);
    expect(screen.getByText(/unanswered for 10 min/i)).toBeInTheDocument();
    const step = screen.getByRole("button", { name: /meena aunty, neighbour/i });
    fireEvent.click(step);
    expect(
      screen.getByRole("button", { name: /meena aunty, neighbour, .*reached/i })
    ).toBeInTheDocument();
  });

  it("FamilyCallRosterRow rotates the turn", () => {
    const onRotate = vi.fn();
    render(<FamilyCallRosterRow onRotate={onRotate} />);
    expect(screen.getByText(/who calls amma this week/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /ravi called, move to next/i }));
    expect(onRotate).toHaveBeenCalledWith("Suma");
    expect(
      screen.getByRole("button", { name: /suma called, move to next/i })
    ).toBeInTheDocument();
    expect(screen.getByText("· this week").parentElement).toHaveTextContent("Suma");
  });

  it("WanderingSafeZoneCard toggles the alert", () => {
    const onToggleNotify = vi.fn();
    render(<WanderingSafeZoneCard onToggleNotify={onToggleNotify} />);
    expect(screen.getByText(/nana is within the safe zone/i)).toBeInTheDocument();
    expect(screen.getByText(/500 m around home/i)).toBeInTheDocument();
    const toggle = screen.getByRole("button", { name: /you'll be alerted if they leave/i });
    fireEvent.click(toggle);
    expect(onToggleNotify).toHaveBeenCalledWith(false);
    expect(screen.getByText(/notify me if they leave/i)).toBeInTheDocument();
  });

  it("VisitGapCard plans a visit", () => {
    const onPlan = vi.fn();
    render(<VisitGapCard onPlan={onPlan} />);
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText(/ravi was there, last visit 17 nov/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /plan a visit/i }));
    expect(onPlan).toHaveBeenCalled();
    expect(screen.getByText(/visit planned for sunday, 11 am/i)).toBeInTheDocument();
  });

  it("AirQualityAdvisoryTile arms the clear-air alert", () => {
    const onToggleAlert = vi.fn();
    render(<AirQualityAdvisoryTile onToggleAlert={onToggleAlert} />);
    expect(screen.getByText("152")).toBeInTheDocument();
    expect(screen.getByText("Unhealthy")).toBeInTheDocument();
    expect(screen.getByText(/keep nana indoors/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /alert me when it clears/i }));
    expect(onToggleAlert).toHaveBeenCalledWith(true);
    expect(screen.getByText(/we'll ping you when it clears/i)).toBeInTheDocument();
  });
});
