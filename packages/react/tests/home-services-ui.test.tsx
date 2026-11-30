import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"

import { ServiceAreaCheck } from "../src/components/service-area-check"
import { QuoteRequestStepCard } from "../src/components/quote-request-step-card"
import { BeforeAfterPairCard } from "../src/components/before-after-pair-card"
import { EmergencyCallBanner } from "../src/components/emergency-call-banner"
import { LicenseVerificationCard } from "../src/components/license-verification-card"
import { QuoteValidityRow } from "../src/components/quote-validity-row"
import { RecurringServiceCard } from "../src/components/recurring-service-card"
import { ServiceGuaranteeCard } from "../src/components/service-guarantee-card"
import { BusinessHoursCard } from "../src/components/business-hours-card"
import { PreferredTechnicianRow } from "../src/components/preferred-technician-row"
import { QuoteCompareCard } from "../src/components/quote-compare-card"
import { VisitPrepCard } from "../src/components/visit-prep-card"

describe("ServiceAreaCheck", () => {
  it("confirms a covered PIN with earliest visit", () => {
    render(<ServiceAreaCheck />)
    fireEvent.change(screen.getByLabelText(/enter your pin/i), { target: { value: "500081" } })
    fireEvent.click(screen.getByRole("button", { name: "Check" }))
    expect(screen.getByText(/Yes, we cover Hitech City/)).toBeInTheDocument()
    expect(screen.getByText(/Earliest visit: tomorrow/)).toBeInTheDocument()
  })

  it("flags an uncovered PIN", () => {
    render(<ServiceAreaCheck />)
    fireEvent.change(screen.getByLabelText(/enter your pin/i), { target: { value: "999999" } })
    fireEvent.click(screen.getByRole("button", { name: "Check" }))
    expect(screen.getByText(/do not cover this PIN yet/)).toBeInTheDocument()
  })
})

describe("QuoteRequestStepCard", () => {
  it("shows step progress and photo count", () => {
    render(<QuoteRequestStepCard />)
    expect(screen.getByText("Step 2 of 3")).toBeInTheDocument()
    expect(screen.getByText("3/5 photos")).toBeInTheDocument()
  })
})

describe("BeforeAfterPairCard", () => {
  it("renders labeled before and after tiles", () => {
    render(<BeforeAfterPairCard />)
    expect(screen.getByText("Before")).toBeInTheDocument()
    expect(screen.getByText("After")).toBeInTheDocument()
    expect(screen.getByText("Kitchen tap overhaul")).toBeInTheDocument()
  })
})

describe("EmergencyCallBanner", () => {
  it("renders alert role and call CTA", () => {
    const onCall = vi.fn()
    render(<EmergencyCallBanner onCall={onCall} />)
    expect(screen.getByRole("alert")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: /call now/i }))
    expect(onCall).toHaveBeenCalled()
  })
})

describe("LicenseVerificationCard", () => {
  it("lists verified credentials with references", () => {
    render(<LicenseVerificationCard />)
    expect(screen.getByText("Electrical contractor licence")).toBeInTheDocument()
    expect(screen.getByText("TS-ELC-20411")).toBeInTheDocument()
  })
})

describe("QuoteValidityRow", () => {
  it("shows en-IN amount and days left, accepts quote", () => {
    const onAccept = vi.fn()
    render(<QuoteValidityRow amount={5400} daysLeft={6} onAccept={onAccept} />)
    expect(screen.getByText(/Rs 5,400/)).toBeInTheDocument()
    expect(screen.getByText(/Valid for 6 more days/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Accept quote" }))
    expect(onAccept).toHaveBeenCalled()
  })
})

describe("RecurringServiceCard", () => {
  it("defaults to fortnightly and fires onChange", () => {
    const onChange = vi.fn()
    render(<RecurringServiceCard onChange={onChange} />)
    expect(screen.getByRole("radio", { name: /every 2 weeks/i })).toBeChecked()
    fireEvent.click(screen.getByRole("radio", { name: /weekly/i }))
    expect(onChange).toHaveBeenCalledWith("weekly")
    expect(screen.getByRole("radio", { name: /weekly/i })).toBeChecked()
  })
})

describe("ServiceGuaranteeCard", () => {
  it("shows guarantee window and claim action", () => {
    render(<ServiceGuaranteeCard />)
    expect(screen.getByText(/30-day fix-free guarantee/)).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /claim a free re-fix/i })).toBeInTheDocument()
  })
})

describe("BusinessHoursCard", () => {
  it("shows open-now and weekly hours", () => {
    render(<BusinessHoursCard />)
    expect(screen.getByText("Open now")).toBeInTheDocument()
    expect(screen.getByText("Mon - Fri")).toBeInTheDocument()
    expect(screen.getByText("8:00 - 20:00")).toBeInTheDocument()
  })
})

describe("PreferredTechnicianRow", () => {
  it("toggles the switch and fires onChange", () => {
    const onChange = vi.fn()
    render(<PreferredTechnicianRow onChange={onChange} />)
    const sw = screen.getByRole("switch", { name: /request ravi k\. again/i })
    expect(sw).toHaveAttribute("aria-checked", "true")
    fireEvent.click(sw)
    expect(onChange).toHaveBeenCalledWith(false)
    expect(sw).toHaveAttribute("aria-checked", "false")
  })
})

describe("QuoteCompareCard", () => {
  it("marks the cheapest quote and selects on click", () => {
    const onSelect = vi.fn()
    render(<QuoteCompareCard onSelect={onSelect} />)
    expect(screen.getByText("Lowest")).toBeInTheDocument()
    expect(screen.getByText("Rs 4,900")).toBeInTheDocument()
    fireEvent.click(screen.getByText("HomeHero"))
    expect(onSelect).toHaveBeenCalledWith("q3")
  })
})

describe("VisitPrepCard", () => {
  it("lists prep steps", () => {
    render(<VisitPrepCard />)
    expect(screen.getByText("Keep pets in another room")).toBeInTheDocument()
    expect(screen.getByText(/AC service on Sat, 6 Dec/)).toBeInTheDocument()
  })
})
