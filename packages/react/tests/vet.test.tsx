import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { PetVisitQueueRow } from "../src/components/pet-visit-queue-row";
import { TreatmentPlanStepRow } from "../src/components/treatment-plan-step-row";
import { BoardingStayCard } from "../src/components/boarding-stay-card";
import { TriageLevelChip } from "../src/components/triage-level-chip";
import { DischargeInstructionsCard } from "../src/components/discharge-instructions-card";
import { AppointmentReasonChips } from "../src/components/appointment-reason-chips";
import { PetInsuranceTile } from "../src/components/pet-insurance-tile";
import { GroomingAddonRow } from "../src/components/grooming-addon-row";
import { ParasitePreventionRow } from "../src/components/parasite-prevention-row";
import { BodyConditionTile } from "../src/components/body-condition-tile";
import { FluidRateRow } from "../src/components/fluid-rate-row";
import { ImagingStudyRow } from "../src/components/imaging-study-row";

describe("PetVisitQueueRow", () => {
  it("renders position, pet and status", () => {
    render(<PetVisitQueueRow position={2} petName="Miso" species="Cat" status="in-exam" />);
    expect(screen.getByLabelText("Position 2")).toBeTruthy();
    expect(screen.getByText(/Miso/)).toBeTruthy();
    expect(screen.getByText("In exam")).toBeTruthy();
  });
});

describe("TreatmentPlanStepRow", () => {
  it("shows step, phase, estimate and status", () => {
    render(<TreatmentPlanStepRow step={2} title="Dental scaling under sedation" phase="Phase 2 of 3" estimate="₹6,500" status="current" />);
    expect(screen.getByText(/Step 2: Dental scaling/)).toBeTruthy();
    expect(screen.getByText("In progress")).toBeTruthy();
    expect(screen.getByText("₹6,500")).toBeTruthy();
  });
});

describe("BoardingStayCard", () => {
  it("renders dates, suite and feeding notes", () => {
    render(<BoardingStayCard petName="Bruno" checkIn="Fri, 4 Dec" checkOut="Mon, 7 Dec" suite="Suite 6 · garden wing" />);
    expect(screen.getByText(/Fri, 4 Dec/)).toBeTruthy();
    expect(screen.getByText(/Suite 6/)).toBeTruthy();
    expect(screen.getByText("Daily report sent")).toBeTruthy();
  });
});

describe("TriageLevelChip", () => {
  it("shows level number, label and wait", () => {
    render(<TriageLevelChip level={2} typicalWait="seen immediately" />);
    expect(screen.getByText("2")).toBeTruthy();
    expect(screen.getByText("Emergency")).toBeTruthy();
    expect(screen.getByText(/seen immediately/)).toBeTruthy();
  });
});

describe("DischargeInstructionsCard", () => {
  it("lists medication and warning signs", () => {
    render(<DischargeInstructionsCard petName="Miso" medications={["Meloxicam 0.1 ml once daily"]} warningSigns="Call us if she refuses food." />);
    expect(screen.getByText(/Meloxicam 0.1 ml once daily/)).toBeTruthy();
    expect(screen.getByText(/Call us if she refuses food/)).toBeTruthy();
  });
});

describe("AppointmentReasonChips", () => {
  it("single-selects a reason and reports it", () => {
    const onValueChange = vi.fn();
    render(<AppointmentReasonChips onValueChange={onValueChange} />);
    const dental = screen.getByRole("radio", { name: /Dental/ });
    fireEvent.click(dental);
    expect(onValueChange).toHaveBeenCalledWith("Dental");
    expect(dental.getAttribute("aria-checked")).toBe("true");
    expect(screen.getByRole("radio", { name: /Skin check/ }).getAttribute("aria-checked")).toBe("false");
  });
});

describe("PetInsuranceTile", () => {
  it("progressbar reflects deductible usage", () => {
    render(<PetInsuranceTile deductibleUsed={3200} deductibleTotal={5000} />);
    const bar = screen.getByRole("progressbar");
    expect(bar.getAttribute("aria-valuenow")).toBe("3200");
    expect(bar.getAttribute("aria-valuemax")).toBe("5000");
    expect(screen.getByText(/80% back/)).toBeTruthy();
  });
});

describe("GroomingAddonRow", () => {
  it("toggles uncontrolled add state", () => {
    const onAddedChange = vi.fn();
    render(<GroomingAddonRow name="Nail trim and file" price="₹300" onAddedChange={onAddedChange} />);
    const sw = screen.getByRole("switch", { name: /Add Nail trim and file/ });
    expect(sw.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(sw);
    expect(sw.getAttribute("aria-checked")).toBe("true");
    expect(onAddedChange).toHaveBeenCalledWith(true);
  });
});

describe("ParasitePreventionRow", () => {
  it("shows overdue tone when past due", () => {
    render(<ParasitePreventionRow product="Bravecto chew" nextDue="2 Jan" overdue />);
    expect(screen.getByText("Overdue since 2 Jan")).toBeTruthy();
  });
});

describe("BodyConditionTile", () => {
  it("renders score with band label", () => {
    render(<BodyConditionTile petName="Bruno" score={6} />);
    expect(screen.getByRole("img", { name: /Body condition score 6 of 9/ })).toBeTruthy();
    expect(screen.getAllByText(/over ideal/).length).toBeGreaterThan(0);
  });
});

describe("FluidRateRow", () => {
  it("progressbar reflects infused volume", () => {
    render(<FluidRateRow petName="Miso" rateMlPerHour={24} infusedMl={180} totalMl={300} />);
    const bar = screen.getByRole("progressbar", { name: /Miso fluids/ });
    expect(bar.getAttribute("aria-valuenow")).toBe("180");
    expect(screen.getByText(/24 ml\/hr/)).toBeTruthy();
  });
});

describe("ImagingStudyRow", () => {
  it("renders study, body part and status", () => {
    render(<ImagingStudyRow study="X-ray, 2 views" bodyPart="Right hind leg" status="reported" />);
    expect(screen.getByText(/X-ray, 2 views/)).toBeTruthy();
    expect(screen.getByText("Report ready")).toBeTruthy();
  });
});
