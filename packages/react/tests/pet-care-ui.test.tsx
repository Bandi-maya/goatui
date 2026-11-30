import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"

import { FeedingScheduleTracker } from "../src/components/feeding-schedule-tracker"
import { LostPetAlertCard } from "../src/components/lost-pet-alert-card"
import { MicrochipIdCardCatalog as MicrochipIdCard} from "../src/components/microchip-id-card-catalog"
import { PetSwitcherRow } from "../src/components/pet-switcher-row"
import { PetPassportCard } from "../src/components/pet-passport-card"
import { TrainingProgressCard } from "../src/components/training-progress-card"
import { PortionCalculatorCard } from "../src/components/portion-calculator-card"
import { BreedPickerCard } from "../src/components/breed-picker-card"
import { PetBirthdayCard } from "../src/components/pet-birthday-card"
import { AdoptionStoryCard } from "../src/components/adoption-story-card"
import { DogParkCheckinCard } from "../src/components/dog-park-checkin-card"
import { AdoptionCountdownCard } from "../src/components/adoption-countdown-card"

describe("FeedingScheduleTracker", () => {
  it("marks all fed when every slot is checked", () => {
    const onChange = vi.fn()
    render(<FeedingScheduleTracker onChange={onChange} />)
    expect(screen.getByText("1/2 fed")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: /evening/i }))
    expect(screen.getByText("All fed today")).toBeInTheDocument()
    expect(onChange).toHaveBeenLastCalledWith(["morning", "evening"])
  })
})

describe("LostPetAlertCard", () => {
  it("shows last-seen and fires contact", () => {
    const onContact = vi.fn()
    render(<LostPetAlertCard onContact={onContact} />)
    expect(screen.getByText("KBR Park gate 2")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: /i have seen milo/i }))
    expect(onContact).toHaveBeenCalled()
  })
})

describe("MicrochipIdCard", () => {
  it("verifies the chip inline", () => {
    const onVerify = vi.fn()
    render(<MicrochipIdCard onVerify={onVerify} />)
    expect(screen.getByText("981 0200 3321 7765")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: /verify with the registry/i }))
    expect(screen.getByRole("status")).toHaveTextContent(/chip is active/)
    expect(onVerify).toHaveBeenCalled()
  })
})

describe("PetSwitcherRow", () => {
  it("switches the active pet", () => {
    const onChange = vi.fn()
    render(<PetSwitcherRow onChange={onChange} />)
    expect(screen.getByRole("tab", { name: /bruno/i })).toHaveAttribute("aria-selected", "true")
    fireEvent.click(screen.getByRole("tab", { name: /milo/i }))
    expect(onChange).toHaveBeenCalledWith("milo")
    expect(screen.getByRole("tab", { name: /milo/i })).toHaveAttribute("aria-selected", "true")
  })
})

describe("PetPassportCard", () => {
  it("flags renewal when any entry is invalid", () => {
    render(<PetPassportCard />)
    expect(screen.getByText("Renewal needed")).toBeInTheDocument()
    expect(screen.getByText("Expired Sep 2025")).toBeInTheDocument()
  })
})

describe("TrainingProgressCard", () => {
  it("exposes per-command meters", () => {
    render(<TrainingProgressCard />)
    expect(screen.getByRole("meter", { name: /sit: level 5 of 5/i })).toBeInTheDocument()
    expect(screen.getByRole("meter", { name: /come when called: level 2 of 5/i })).toBeInTheDocument()
  })
})

describe("PortionCalculatorCard", () => {
  it("computes grams from weight and activity", () => {
    // 28 kg * 12 g/kg * 1.0 = 336
    render(<PortionCalculatorCard />)
    expect(screen.getByText("336 g / day")).toBeInTheDocument()
    // high activity: 28 * 12 * 1.25 = 420
    fireEvent.click(screen.getByRole("button", { name: "high" }))
    expect(screen.getByText("420 g / day")).toBeInTheDocument()
    // decrease weight: 27 * 12 * 1.25 = 405
    fireEvent.click(screen.getByRole("button", { name: /decrease weight/i }))
    expect(screen.getByText("405 g / day")).toBeInTheDocument()
  })
})

describe("BreedPickerCard", () => {
  it("shows the selected breed's traits and updates on pick", () => {
    render(<BreedPickerCard />)
    expect(screen.getByText("Families, apartments")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Labrador" }))
    expect(screen.getByText("Kids, other dogs")).toBeInTheDocument()
    expect(screen.getByText("High")).toBeInTheDocument()
  })
})

describe("PetBirthdayCard", () => {
  it("shows days away and the age line", () => {
    render(<PetBirthdayCard />)
    expect(screen.getByText("Milo turns 3 on 14 Dec")).toBeInTheDocument()
    expect(screen.getByText("15")).toBeInTheDocument()
  })
})

describe("AdoptionStoryCard", () => {
  it("shows the quote and family", () => {
    render(<AdoptionStoryCard />)
    expect(screen.getByText(/slept through the first night/)).toBeInTheDocument()
    expect(screen.getByText("The Reddys, Hyderabad")).toBeInTheDocument()
  })
})

describe("DogParkCheckinCard", () => {
  it("counts your dog when checked in", () => {
    const onToggle = vi.fn()
    render(<DogParkCheckinCard onToggle={onToggle} />)
    expect(screen.getByText("4 dogs here now")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Check in" }))
    expect(screen.getByText(/5 dogs here now/)).toBeInTheDocument()
    expect(onToggle).toHaveBeenCalledWith(true)
  })
})

describe("AdoptionCountdownCard", () => {
  it("shows days to go and step states", () => {
    render(<AdoptionCountdownCard />)
    expect(screen.getByText("4 days")).toBeInTheDocument()
    expect(screen.getByText("Home check passed")).toBeInTheDocument()
    expect(screen.getByText("Pickup day")).toBeInTheDocument()
  })
})
