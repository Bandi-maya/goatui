import * as React from "react";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import {
  AppointmentCard,
  MedicationRow,
  VitalsTile,
  LabResultRow,
  CareTeamCard,
  SymptomCheckerStep,
  PrescriptionRefillCard,
  VisitSummaryRow,
  InsuranceCoverageTile,
  AllergyChipRow,
  ImmunizationRow,
  MessageThreadRow,
} from "../src";

beforeAll(() => {
  class IO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  // @ts-expect-error jsdom lacks IntersectionObserver
  global.IntersectionObserver = IO;
});

afterEach(cleanup);

describe("healthcare patient portal UI", () => {
  it("AppointmentCard arms the join button only when joinable", () => {
    const onJoin = vi.fn();
    const { rerender } = render(
      <AppointmentCard aria-label="Cardiology follow-up" provider="Dr. Asha Rao" specialty="Cardiology" when="Tue, Dec 2 · 10:30 AM" mode="video" onJoin={onJoin} />
    );
    const off = screen.getByRole("button", { name: /not yet/i });
    expect(off.hasAttribute("disabled")).toBe(true);
    rerender(
      <AppointmentCard aria-label="Cardiology follow-up" provider="Dr. Asha Rao" specialty="Cardiology" when="Tue, Dec 2 · 10:30 AM" mode="video" joinable onJoin={onJoin} />
    );
    const on = screen.getByRole("button", { name: /join visit/i });
    fireEvent.click(on);
    expect(onJoin).toHaveBeenCalledTimes(1);
  });

  it("MedicationRow toggles taken as a switch and reports the change", () => {
    const onTakenChange = vi.fn();
    render(<MedicationRow aria-label="Metformin 8 AM" name="Metformin" dose="500 mg · 1 tablet" time="8:00 AM" onTakenChange={onTakenChange} />);
    const sw = screen.getByRole("switch", { name: /mark metformin as taken/i });
    expect(sw.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(sw);
    expect(sw.getAttribute("aria-checked")).toBe("true");
    expect(onTakenChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("Taken")).toBeTruthy();
  });

  it("VitalsTile shows the reading, unit, trend and sparkline", () => {
    const { container } = render(
      <VitalsTile aria-label="Heart rate" label="Heart rate" value="72" unit="bpm" delta="-3 bpm" trend="down" trendGood points={[70, 74, 71, 73, 72]} />
    );
    const region = screen.getByRole("region", { name: "Heart rate" });
    expect(region.textContent).toContain("72");
    expect(region.textContent).toContain("bpm");
    expect(region.textContent).toContain("-3 bpm");
    expect(container.querySelector("polyline")).toBeTruthy();
  });

  it("LabResultRow flags an out-of-range value on the range bar", () => {
    render(<LabResultRow aria-label="HbA1c" test="HbA1c" value={6.4} unit="%" rangeLow={4} rangeHigh={5.6} date="Nov 20" />);
    const region = screen.getByRole("region", { name: "HbA1c" });
    expect(screen.getByText("High")).toBeTruthy();
    const bar = region.querySelector('[role="img"]')!;
    expect(bar.getAttribute("aria-label")).toContain("above range");
    expect(bar.getAttribute("aria-label")).toContain("4 to 5.6");
  });

  it("CareTeamCard renders initials, role, status and a message action", () => {
    const onMessage = vi.fn();
    render(<CareTeamCard aria-label="Dr. Asha Rao" name="Asha Rao" role="Cardiologist" clinic="Apollo, Hyderabad" status="Available today" onMessage={onMessage} />);
    const region = screen.getByRole("region", { name: "Dr. Asha Rao" });
    expect(region.textContent).toContain("AR");
    expect(region.textContent).toContain("Cardiologist");
    expect(region.textContent).toContain("Available today");
    fireEvent.click(screen.getByRole("button", { name: "Message" }));
    expect(onMessage).toHaveBeenCalledTimes(1);
  });

  it("SymptomCheckerStep gates Continue on a selection and supports multi", () => {
    const onSelectionChange = vi.fn();
    const onNext = vi.fn();
    const options = [
      { id: "fever", label: "Fever" },
      { id: "cough", label: "Cough" },
      { id: "ache", label: "Body ache" },
    ];
    render(<SymptomCheckerStep aria-label="Symptoms" step={2} totalSteps={4} question="What are you feeling?" options={options} multi onSelectionChange={onSelectionChange} onNext={onNext} />);
    expect(screen.getByText("Step 2 of 4")).toBeTruthy();
    const cont = screen.getByRole("button", { name: "Continue" });
    expect(cont.hasAttribute("disabled")).toBe(true);
    fireEvent.click(screen.getByRole("checkbox", { name: "Fever" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Cough" }));
    expect(onSelectionChange).toHaveBeenLastCalledWith(["fever", "cough"]);
    expect(cont.hasAttribute("disabled")).toBe(false);
    fireEvent.click(cont);
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it("PrescriptionRefillCard requests once and confirms inline", () => {
    const onRequest = vi.fn();
    render(<PrescriptionRefillCard aria-label="Atorvastatin refill" medication="Atorvastatin" dosage="20 mg · once daily" refillsLeft={1} pharmacy="MedPlus, Madhapur" lastFilled="Oct 30" onRequest={onRequest} />);
    expect(screen.getByText("1 refill left")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Request refill" }));
    expect(onRequest).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Refill requested")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Request refill" })).toBeNull();
  });

  it("VisitSummaryRow expands to the visit notes via aria-expanded", () => {
    render(
      <VisitSummaryRow
        aria-label="Annual physical"
        date="Nov 18, 2026"
        provider="Dr. Mehta"
        reason="Annual physical"
        details={[{ label: "Diagnosis", text: "Healthy, no findings" }, { label: "Follow-up", text: "Repeat labs in 6 months" }]}
      />
    );
    const btn = screen.getByRole("button", { name: /annual physical/i });
    expect(btn.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("Healthy, no findings")).toBeNull();
    fireEvent.click(btn);
    expect(btn.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Healthy, no findings")).toBeTruthy();
    expect(screen.getByText("Repeat labs in 6 months")).toBeTruthy();
  });

  it("InsuranceCoverageTile shows copays and a deductible progressbar", () => {
    render(
      <InsuranceCoverageTile
        aria-label="Coverage"
        plan="Family Floater"
        insurer="Star Health"
        memberId="SH-8842"
        deductibleUsed={12000}
        deductibleTotal={25000}
        copays={[{ label: "Primary care", value: "₹500" }, { label: "Specialist", value: "₹900" }]}
        validThrough="Mar 2027"
      />
    );
    const region = screen.getByRole("region", { name: "Coverage" });
    expect(region.textContent).toContain("SH-8842");
    expect(region.textContent).toContain("₹500");
    const bar = screen.getByRole("progressbar");
    expect(bar.getAttribute("aria-valuenow")).toBe("48");
    expect(region.textContent).toContain("Valid through Mar 2027");
  });

  it("AllergyChipRow colours by severity and removes via labelled buttons", () => {
    const onRemove = vi.fn();
    render(
      <AllergyChipRow
        aria-label="Allergies"
        title="Allergies"
        allergies={[
          { id: "pen", name: "Penicillin", severity: "severe", reaction: "Anaphylaxis" },
          { id: "dust", name: "Dust", severity: "mild" },
        ]}
        onRemove={onRemove}
      />
    );
    const chips = screen.getAllByRole("listitem");
    expect(chips.length).toBe(2);
    expect(chips[0].textContent).toContain("severe · Anaphylaxis");
    fireEvent.click(screen.getByRole("button", { name: "Remove allergy Penicillin" }));
    expect(onRemove).toHaveBeenCalledWith("pen");
  });

  it("ImmunizationRow tracks dose progress and the complete state", () => {
    const { rerender } = render(<ImmunizationRow aria-label="Hepatitis B" vaccine="Hepatitis B" dose={2} totalDoses={3} lastDate="Sep 4, 2026" nextDue="Due Mar 2027" />);
    const region = screen.getByRole("region", { name: "Hepatitis B" });
    expect(region.textContent).toContain("Dose 2 of 3");
    expect(region.textContent).toContain("Due Mar 2027");
    rerender(<ImmunizationRow aria-label="Hepatitis B" vaccine="Hepatitis B" dose={3} totalDoses={3} />);
    expect(screen.getByText("Complete")).toBeTruthy();
  });

  it("MessageThreadRow marks unread threads and opens via link or button", () => {
    const onOpen = vi.fn();
    render(
      <MessageThreadRow aria-label="Lab results thread" sender="Dr. Rao's office" subject="Your lab results are ready" snippet="Everything looks normal" time="2h ago" unread onOpen={onOpen} />
    );
    const region = screen.getByRole("region", { name: "Lab results thread" });
    expect(region.textContent).toContain("Secure");
    expect(region.textContent).toContain("2h ago");
    fireEvent.click(screen.getByRole("button"));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});
