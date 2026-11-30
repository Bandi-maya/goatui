import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"

import { MenuItemCard } from "../src/components/menu-item-card"
import { ModifierGroupPicker } from "../src/components/modifier-group-picker"
import { KitchenOrderTicketCatalog as KitchenOrderTicket} from "../src/components/kitchen-order-ticket-catalog"
import { ComboMealBuilder } from "../src/components/combo-meal-builder"
import { TableQRCodeCard } from "../src/components/table-qr-code-card"
import { CourseProgressCard } from "../src/components/course-progress-card"
import { LoyaltyStampsCard } from "../src/components/loyalty-stamps-card"
import { NutritionFactsRow } from "../src/components/nutrition-facts-row"
import { ReorderLastMealCard } from "../src/components/reorder-last-meal-card"
import { GroupOrderLinkCard } from "../src/components/group-order-link-card"
import { DailySpecialCard } from "../src/components/daily-special-card"
import { CallServerRow } from "../src/components/call-server-row"

describe("MenuItemCard", () => {
  it("shows en-IN price, dietary tags and spice dots", () => {
    render(<MenuItemCard />)
    expect(screen.getByText("Rs 320")).toBeInTheDocument()
    expect(screen.getByText("Veg")).toBeInTheDocument()
    expect(screen.getByRole("img", { name: /spice level 2 of 3/i })).toBeInTheDocument()
  })
})

describe("ModifierGroupPicker", () => {
  it("enforces maxSelect and updates the counter", () => {
    const onChange = vi.fn()
    render(<ModifierGroupPicker onChange={onChange} />)
    expect(screen.getByText(/0\/2/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole("checkbox", { name: /extra cheese/i }))
    fireEvent.click(screen.getByRole("checkbox", { name: /butter naan/i }))
    expect(screen.getByText(/2\/2/)).toBeInTheDocument()
    expect(screen.getByRole("checkbox", { name: /raita/i })).toBeDisabled()
    expect(onChange).toHaveBeenLastCalledWith(["extra-cheese", "butter-naan"])
  })

  it("warns when required and nothing picked", () => {
    render(<ModifierGroupPicker />)
    expect(screen.getByText(/pick at least one/i)).toBeInTheDocument()
  })
})

describe("KitchenOrderTicket", () => {
  it("shows timer, item notes and bump", () => {
    const onBump = vi.fn()
    render(<KitchenOrderTicket onBump={onBump} />)
    expect(screen.getByRole("timer", { name: /elapsed 9 minutes/i })).toBeInTheDocument()
    expect(screen.getByText("less spicy")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: /bump/i }))
    expect(onBump).toHaveBeenCalled()
  })

  it("flags late tickets", () => {
    const { container } = render(<KitchenOrderTicket elapsedMinutes={20} lateAfterMinutes={15} />)
    expect(screen.getByRole("timer").className).toContain("text-destructive")
    expect(container.firstChild).toHaveClass("border-destructive/40")
  })
})

describe("ComboMealBuilder", () => {
  it("reveals the combo price only when all slots are picked", () => {
    const onComplete = vi.fn()
    render(<ComboMealBuilder onComplete={onComplete} />)
    expect(screen.queryByText(/Add combo/)).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Veg biryani" }))
    fireEvent.click(screen.getByRole("button", { name: "Butter naan" }))
    fireEvent.click(screen.getByRole("button", { name: "Sweet lassi" }))
    expect(screen.getByText("Add combo · Rs 399")).toBeInTheDocument()
    expect(onComplete).toHaveBeenCalledWith({ main: "m1", side: "s1", drink: "d2" })
  })
})

describe("TableQRCodeCard", () => {
  it("shows restaurant and table number", () => {
    render(<TableQRCodeCard />)
    expect(screen.getByText(/Dakshin House · Table T-12/)).toBeInTheDocument()
  })
})

describe("CourseProgressCard", () => {
  it("shows per-course states", () => {
    render(<CourseProgressCard />)
    expect(screen.getByText("Served")).toBeInTheDocument()
    expect(screen.getByText("In the kitchen")).toBeInTheDocument()
    expect(screen.getByText("Up next")).toBeInTheDocument()
  })
})

describe("LoyaltyStampsCard", () => {
  it("shows remaining visits to the reward", () => {
    render(<LoyaltyStampsCard />)
    expect(screen.getByText("8/10 stamps")).toBeInTheDocument()
    expect(screen.getByText(/2 more visits to unlock/)).toBeInTheDocument()
  })

  it("announces the unlocked reward when full", () => {
    render(<LoyaltyStampsCard stamps={10} />)
    expect(screen.getByText(/Reward unlocked: Free filter coffee/)).toBeInTheDocument()
  })
})

describe("NutritionFactsRow", () => {
  it("shows calories and macros", () => {
    render(<NutritionFactsRow />)
    expect(screen.getByText("480 kcal")).toBeInTheDocument()
    expect(screen.getByText("18g")).toBeInTheDocument()
  })
})

describe("ReorderLastMealCard", () => {
  it("lists items, total and fires reorder", () => {
    const onReorder = vi.fn()
    render(<ReorderLastMealCard onReorder={onReorder} />)
    expect(screen.getByText(/2x Paneer tikka masala/)).toBeInTheDocument()
    expect(screen.getByText("Rs 815")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: /reorder in one tap/i }))
    expect(onReorder).toHaveBeenCalled()
  })
})

describe("GroupOrderLinkCard", () => {
  it("computes the group item total", () => {
    render(<GroupOrderLinkCard />)
    expect(screen.getByText(/3 joined · 6 items so far/)).toBeInTheDocument()
  })
})

describe("DailySpecialCard", () => {
  it("shows special price with struck usual price", () => {
    render(<DailySpecialCard />)
    expect(screen.getByText("Rs 289")).toBeInTheDocument()
    expect(screen.getByText("Rs 340")).toBeInTheDocument()
    expect(screen.getByText(/till 9 PM today/)).toBeInTheDocument()
  })
})

describe("CallServerRow", () => {
  it("confirms inline after calling", () => {
    render(<CallServerRow />)
    fireEvent.click(screen.getByRole("button", { name: "Call server" }))
    expect(screen.getByRole("status")).toHaveTextContent("Server is on the way")
  })
})
