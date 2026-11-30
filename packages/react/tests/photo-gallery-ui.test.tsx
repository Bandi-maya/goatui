import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"

import { AlbumCoverCard } from "../src/components/album-cover-card"
import { ExifInfoRow } from "../src/components/exif-info-row"
import { DuplicatePhotoGroupCard } from "../src/components/duplicate-photo-group-card"
import { BurstPickRow } from "../src/components/burst-pick-row"
import { YearInReviewCard } from "../src/components/year-in-review-card"
import { PrintOrderCard } from "../src/components/print-order-card"
import { HiddenAlbumCard } from "../src/components/hidden-album-card"
import { PhotoBookProgressCard } from "../src/components/photo-book-progress-card"
import { CullSessionCard } from "../src/components/cull-session-card"
import { JoinAlbumCard } from "../src/components/join-album-card"
import { AlbumCoverPicker } from "../src/components/album-cover-picker"
import { WeekInPhotosCard } from "../src/components/week-in-photos-card"

describe("AlbumCoverCard", () => {
  it("shows en-IN counts", () => {
    render(<AlbumCoverCard />)
    expect(screen.getByText("Goa trip")).toBeInTheDocument()
    expect(screen.getByText("248 photos · 12 videos")).toBeInTheDocument()
  })
})

describe("ExifInfoRow", () => {
  it("shows camera facts", () => {
    render(<ExifInfoRow />)
    expect(screen.getByText("Pixel 8 Pro")).toBeInTheDocument()
    expect(screen.getByText("1/240s")).toBeInTheDocument()
  })
})

describe("DuplicatePhotoGroupCard", () => {
  it("resolves inline and reports the trashed count", () => {
    const onResolve = vi.fn()
    render(<DuplicatePhotoGroupCard onResolve={onResolve} />)
    fireEvent.click(screen.getByRole("button", { name: /keep best, delete rest/i }))
    expect(screen.getByRole("status")).toHaveTextContent("moved 3 to trash")
    expect(onResolve).toHaveBeenCalled()
  })
})

describe("BurstPickRow", () => {
  it("defaults to the suggested frame and changes on pick", () => {
    const onChange = vi.fn()
    render(<BurstPickRow onChange={onChange} />)
    expect(screen.getByRole("button", { name: "Frame 3" })).toHaveAttribute("aria-pressed", "true")
    fireEvent.click(screen.getByRole("button", { name: "Frame 5" }))
    expect(onChange).toHaveBeenCalledWith(4)
  })
})

describe("YearInReviewCard", () => {
  it("shows the year stats", () => {
    render(<YearInReviewCard />)
    expect(screen.getByText("3,412")).toBeInTheDocument()
    expect(screen.getByText("Your 2025 in photos")).toBeInTheDocument()
  })
})

describe("PrintOrderCard", () => {
  it("computes the running total from quantities", () => {
    const onOrder = vi.fn()
    render(<PrintOrderCard onOrder={onOrder} />)
    // default: 2 x Rs 12 = Rs 24
    expect(screen.getByText("Order prints · Rs 24")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: /more 8x10 in prints/i }))
    // 2x12 + 1x79 = 103
    expect(screen.getByText("Order prints · Rs 103")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: /order prints/i }))
    expect(onOrder).toHaveBeenCalledWith(103)
  })
})

describe("HiddenAlbumCard", () => {
  it("unlocks and re-locks", () => {
    render(<HiddenAlbumCard />)
    expect(screen.getByText(/37 items · Locked with Face ID/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Unlock" }))
    expect(screen.getByText("37 items visible")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Lock" }))
    expect(screen.getByText(/Locked with Face ID/)).toBeInTheDocument()
  })
})

describe("PhotoBookProgressCard", () => {
  it("shows computed percent and price", () => {
    render(<PhotoBookProgressCard />)
    expect(screen.getByRole("progressbar", { name: /58% of the photobook/ })).toBeInTheDocument()
    expect(screen.getByText("Rs 1,499")).toBeInTheDocument()
  })
})

describe("CullSessionCard", () => {
  it("counts decisions and finishes", () => {
    const onDone = vi.fn()
    render(<CullSessionCard totalPhotos={2} onDone={onDone} />)
    expect(screen.getByText("2 left")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Keep photo" }))
    fireEvent.click(screen.getByRole("button", { name: "Reject photo" }))
    expect(screen.getByRole("status")).toHaveTextContent("kept 1, rejected 1")
    expect(onDone).toHaveBeenCalledWith(1, 1)
    expect(screen.getByText("4 MB freed so far")).toBeInTheDocument()
  })
})

describe("JoinAlbumCard", () => {
  it("accepts a valid 6-character code", () => {
    const onJoin = vi.fn()
    render(<JoinAlbumCard onJoin={onJoin} />)
    const input = screen.getByLabelText(/album invite code/i)
    fireEvent.change(input, { target: { value: "k7p2qx" } })
    fireEvent.click(screen.getByRole("button", { name: "Join" }))
    expect(onJoin).toHaveBeenCalledWith("K7P2QX")
    expect(screen.getByRole("status")).toHaveTextContent("Joined")
  })

  it("keeps Join disabled on a short code", () => {
    render(<JoinAlbumCard />)
    fireEvent.change(screen.getByLabelText(/album invite code/i), { target: { value: "K7P" } })
    expect(screen.getByRole("button", { name: "Join" })).toBeDisabled()
  })
})

describe("AlbumCoverPicker", () => {
  it("changes the picked cover", () => {
    const onChange = vi.fn()
    render(<AlbumCoverPicker onChange={onChange} />)
    expect(screen.getByRole("button", { name: "Cover option 1" })).toHaveAttribute("aria-pressed", "true")
    fireEvent.click(screen.getByRole("button", { name: "Cover option 3" }))
    expect(onChange).toHaveBeenCalledWith(2)
  })
})

describe("WeekInPhotosCard", () => {
  it("shows the digest and an accessible day summary", () => {
    render(<WeekInPhotosCard />)
    expect(screen.getByText("84 photos · 3 videos added")).toBeInTheDocument()
    expect(screen.getByRole("img", { name: /photos per day: 4, 12, 0/i })).toBeInTheDocument()
  })
})
