import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  DoctorCard, AppointmentBookingFlow, PrescriptionList, VitalsTile, SymptomCheckerSteps,
  InsuranceCard, LabResultList, MedicationSchedule, VaccinationRecord, CareTeamList,
  PatientInfoCard, VideoVisitCard,
} from "../src";
import { VitalsTileWorker } from "../src/components/vitals-tile-worker";

describe("DoctorCard", () => {
  it("renders details and books", () => {
    const onBook = vi.fn();
    render(<DoctorCard name="Dr Dev Rao" specialty="Cardiology" rating={4.8} reviewCount={210} nextAvailable="Today, 16:30" onBook={onBook} />);
    expect(screen.getByText("Dr Dev Rao")).toBeInTheDocument();
    expect(screen.getByText("4.8")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /book appointment/i }));
    expect(onBook).toHaveBeenCalled();
  });
  it("disables booking when not accepting patients", () => {
    render(<DoctorCard name="Dr Full" acceptingNewPatients={false} />);
    expect(screen.getByRole("button", { name: /book/i })).toBeDisabled();
    expect(screen.getByText("Full")).toBeInTheDocument();
  });
});

describe("AppointmentBookingFlow", () => {
  const doctors = [{ id: "d1", name: "Dr Dev Rao", specialty: "GP", nextAvailable: "Today" }];
  const days = [{ date: new Date(2026, 11, 1), slots: ["09:00", "09:30"] }];
  it("walks doctor -> slot -> details and completes", () => {
    const onComplete = vi.fn();
    render(<AppointmentBookingFlow doctors={doctors} days={days} onComplete={onComplete} />);
    fireEvent.click(screen.getByRole("button", { name: /dr dev rao/i }));
    fireEvent.click(screen.getByRole("button", { name: "09:30" }));
    fireEvent.click(screen.getByRole("button", { name: /continue/i }));
    fireEvent.change(screen.getByLabelText(/reason for visit/i), { target: { value: "Fever" } });
    fireEvent.click(screen.getByRole("button", { name: /confirm appointment/i }));
    expect(onComplete).toHaveBeenCalledWith({ doctorId: "d1", dateIso: "2026-12-01", slot: "09:30", reason: "Fever" });
  });
  it("gates continue until a slot is picked and supports back", () => {
    render(<AppointmentBookingFlow doctors={doctors} days={days} />);
    fireEvent.click(screen.getByRole("button", { name: /dr dev rao/i }));
    expect(screen.getByRole("button", { name: /continue/i })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "09:00" }));
    expect(screen.getByRole("button", { name: /continue/i })).toBeEnabled();
    fireEvent.click(screen.getByRole("button", { name: /back/i }));
    expect(screen.getByRole("button", { name: /dr dev rao/i })).toBeInTheDocument();
  });
});

describe("PrescriptionList", () => {
  it("renders rows with refill state and actions", () => {
    const onRefill = vi.fn();
    render(<PrescriptionList prescriptions={[
      { id: "p1", medication: "Metformin", dosage: "500 mg", frequency: "Twice daily", refillsLeft: 2, status: "active" },
      { id: "p2", medication: "Amoxicillin", refillsLeft: 0, status: "expired" },
    ]} onRefill={onRefill} />);
    expect(screen.getByText("Metformin")).toBeInTheDocument();
    expect(screen.getByText(/2 refills left/)).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /request refill/i })).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: /request refill/i }));
    expect(onRefill).toHaveBeenCalledWith("p1");
  });
});


describe("SymptomCheckerSteps", () => {
  const steps = [
    { id: "s1", question: "What brings you in?", options: ["Fever", "Cough", "Pain"], multi: true },
    { id: "s2", question: "How long?", options: ["A day", "A week"] },
  ];
  it("supports multi-select and completes with answers", () => {
    const onComplete = vi.fn();
    render(<SymptomCheckerSteps steps={steps} onComplete={onComplete} />);
    fireEvent.click(screen.getByRole("button", { name: "Fever" }));
    fireEvent.click(screen.getByRole("button", { name: "Cough" }));
    fireEvent.click(screen.getByRole("button", { name: /next/i }));
    expect(screen.getByText("Step 2 of 2")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "A day" }));
    fireEvent.click(screen.getByRole("button", { name: /see result/i }));
    expect(onComplete).toHaveBeenCalledWith({ s1: ["Fever", "Cough"], s2: ["A day"] });
  });
  it("single-select replaces the previous pick and next is gated", () => {
    render(<SymptomCheckerSteps steps={[{ id: "s1", question: "How long?", options: ["Fever", "Pain"] }]} />);
    expect(screen.getByRole("button", { name: /see result/i })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Fever" }));
    fireEvent.click(screen.getByRole("button", { name: "Pain" }));
    expect(screen.getByRole("button", { name: "Pain" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Fever" })).toHaveAttribute("aria-pressed", "false");
  });
});

describe("InsuranceCard", () => {
  it("renders member details and copays", () => {
    render(<InsuranceCard provider="Acme Health" plan="Gold PPO" memberName="Maya Bandi" memberId="MB-001" groupNumber="G-99" copays={[{ label: "Visit", amount: "₹200" }, { label: "ER", amount: "₹1500" }]} />);
    expect(screen.getByText("Acme Health")).toBeInTheDocument();
    expect(screen.getByText("MB-001")).toBeInTheDocument();
    expect(screen.getByText("₹200")).toBeInTheDocument();
  });
});

describe("LabResultList", () => {
  it("renders rows with flags and select action", () => {
    const onSelect = vi.fn();
    render(<LabResultList results={[
      { id: "l1", test: "HbA1c", value: "5.4", unit: "%", referenceRange: "4.0 - 5.6", flag: "normal", date: "24 Nov" },
      { id: "l2", test: "LDL", value: "160", unit: "mg/dL", flag: "high" },
    ]} onSelect={onSelect} />);
    expect(screen.getByText("HbA1c")).toBeInTheDocument();
    expect(screen.getByText("high")).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: /view/i })[0]);
    expect(onSelect).toHaveBeenCalledWith("l1");
  });
});

describe("MedicationSchedule", () => {
  it("toggles doses and updates the count", () => {
    const onToggle = vi.fn();
    render(<MedicationSchedule doses={[
      { id: "d1", medication: "Metformin", dosage: "500 mg", time: "08:00" },
      { id: "d2", medication: "Vitamin D", time: "21:00" },
    ]} onToggle={onToggle} />);
    expect(screen.getByText("0/2 taken")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /metformin/i }));
    expect(onToggle).toHaveBeenCalledWith("d1", true);
    expect(screen.getByText("1/2 taken")).toBeInTheDocument();
  });
});

describe("VaccinationRecord", () => {
  it("renders entries with next-due chips", () => {
    render(<VaccinationRecord vaccinations={[{ id: "v1", vaccine: "COVID-19", dose: "Dose 2 of 2", date: "12 Jan 2026", nextDue: "Jan 2027" }]} />);
    expect(screen.getByText("COVID-19")).toBeInTheDocument();
    expect(screen.getByText(/next due jan 2027/i)).toBeInTheDocument();
  });
});

describe("CareTeamList", () => {
  it("renders members with primary badge and message action", () => {
    const onMessage = vi.fn();
    render(<CareTeamList members={[{ id: "c1", name: "Dr Dev Rao", role: "GP", primary: true, phone: "+919999999999" }]} onMessage={onMessage} />);
    expect(screen.getByText("Primary")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /call/i })).toHaveAttribute("href", "tel:+919999999999");
    fireEvent.click(screen.getByRole("button", { name: /message/i }));
    expect(onMessage).toHaveBeenCalledWith("c1");
  });
});

describe("PatientInfoCard", () => {
  it("renders blood type, allergies and conditions", () => {
    render(<PatientInfoCard name="Maya Bandi" demographics="34 yrs · F" bloodType="O+" allergies={["Penicillin"]} conditions={["Asthma"]} />);
    expect(screen.getByText("O+")).toBeInTheDocument();
    expect(screen.getByText("Penicillin")).toBeInTheDocument();
    expect(screen.getByText("Asthma")).toBeInTheDocument();
  });
});

describe("VideoVisitCard", () => {
  it("enables join within the window and joins via link", () => {
    render(<VideoVisitCard doctorName="Dr Dev Rao" when="Today, 16:30" startsInMinutes={5} joinHref="/visit/v1" />);
    expect(screen.getByRole("link", { name: /join video visit/i })).toHaveAttribute("href", "/visit/v1");
    expect(screen.getByText("in 5 min")).toBeInTheDocument();
  });
  it("disables join outside the window", () => {
    render(<VideoVisitCard doctorName="Dr Dev Rao" startsInMinutes={45} />);
    expect(screen.getByRole("button", { name: /join video visit/i })).toBeDisabled();
    expect(screen.getByText(/join opens 10 minutes/i)).toBeInTheDocument();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const VitalsTile = VitalsTileWorker;
  it("renders value, range, trend and sparkline", () => {
    render(<VitalsTile label="Heart rate" value="72" unit="bpm" normalRange="60-100" trendPercent={3} spark={[{ value: 70 }, { value: 72 }, { value: 71 }]} status="normal" />);
    expect(screen.getByText("Heart rate")).toBeInTheDocument();
    expect(screen.getByText("72")).toBeInTheDocument();
    expect(screen.getByText(/60-100/)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /heart rate trend/i })).toBeInTheDocument();
    expect(screen.getByLabelText("status: normal")).toBeInTheDocument();
  });
});
