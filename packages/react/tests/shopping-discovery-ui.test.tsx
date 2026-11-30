import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  SizeSelectorGrid,
  ReviewHighlightCard,
  StockUrgencyMeter,
  FitScaleSlider,
  LookbookShopRow,
  MaterialCareRow,
  PricePerUnitRow,
  LoyaltyMemberPriceRow,
  WarrantyOptionRow,
  TryAtHomeBanner,
  SustainabilityBadgeRow,
  ArPreviewTile,
} from "../src";

describe("shopping & product discovery components", () => {
  it("SizeSelectorGrid selects an in-stock size and blocks sold-out", () => {
    const onSelect = vi.fn();
    render(<SizeSelectorGrid onSelect={onSelect} />);
    expect(screen.getByRole("radio", { name: "M" })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: "S" }));
    expect(onSelect).toHaveBeenCalledWith("S");
    expect(screen.getByRole("radio", { name: "S" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: "XS" })).toBeDisabled();
  });

  it("ReviewHighlightCard toggles a helpful vote", () => {
    render(<ReviewHighlightCard />);
    expect(screen.getByText(/fits like it was stitched/i)).toBeInTheDocument();
    const btn = screen.getByRole("button", { name: /helpful \(214\)/i });
    fireEvent.click(btn);
    expect(screen.getByRole("button", { name: /helpful \(215\)/i })).toBeInTheDocument();
  });

  it("StockUrgencyMeter escalates tone at low stock", () => {
    render(<StockUrgencyMeter left={3} total={40} />);
    expect(screen.getByText(/only 3 left/i)).toBeInTheDocument();
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "3");
  });

  it("FitScaleSlider records a fit vote", () => {
    const onVote = vi.fn();
    render(<FitScaleSlider votes={412} onVote={onVote} />);
    fireEvent.click(screen.getByRole("button", { name: /true to size/i }));
    expect(onVote).toHaveBeenCalledWith("true");
    expect(screen.getByText(/413 buyers weighed in/i)).toBeInTheDocument();
  });

  it("LookbookShopRow activates hotspots and shops all items", () => {
    const onShop = vi.fn();
    render(<LookbookShopRow onShop={onShop} />);
    fireEvent.click(screen.getAllByRole("button", { name: /slub cotton tee/i })[1]);
    fireEvent.click(screen.getByRole("button", { name: /add all 3 to cart/i }));
    expect(onShop).toHaveBeenCalledWith(["jacket", "tee", "boots"]);
  });

  it("MaterialCareRow lists composition and care", () => {
    render(<MaterialCareRow />);
    expect(screen.getByText(/cotton 78%/i)).toBeInTheDocument();
    expect(screen.getByText(/machine wash cold/i)).toBeInTheDocument();
  });

  it("PricePerUnitRow selects a pack and flags best value", () => {
    const onSelect = vi.fn();
    render(<PricePerUnitRow onSelect={onSelect} />);
    expect(screen.getByRole("radio", { name: /1 kg/i })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText(/best value/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: /500 g/i }));
    expect(onSelect).toHaveBeenCalledWith("500g");
  });

  it("LoyaltyMemberPriceRow shows member pricing and join action", () => {
    const onJoin = vi.fn();
    render(<LoyaltyMemberPriceRow onJoin={onJoin} />);
    expect(screen.getByText("Rs 1,790")).toBeInTheDocument();
    expect(screen.getByText(/save rs 200/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /join free/i }));
    expect(onJoin).toHaveBeenCalled();
  });

  it("WarrantyOptionRow picks a plan", () => {
    const onSelect = vi.fn();
    render(<WarrantyOptionRow onSelect={onSelect} />);
    expect(screen.getByRole("radio", { name: /1 year extra/i })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: /2 years extra/i }));
    expect(onSelect).toHaveBeenCalledWith("2yr");
  });

  it("TryAtHomeBanner lists three steps and starts a trial", () => {
    const onStart = vi.fn();
    render(<TryAtHomeBanner onStart={onStart} />);
    expect(screen.getByText(/pick 3/i)).toBeInTheDocument();
    expect(screen.getByText(/pay for keepers/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /start a home trial/i }));
    expect(onStart).toHaveBeenCalled();
  });

  it("SustainabilityBadgeRow expands a badge detail", () => {
    render(<SustainabilityBadgeRow />);
    fireEvent.click(screen.getByRole("button", { name: /fair trade/i }));
    expect(screen.getByText(/living wage/i)).toBeInTheDocument();
  });

  it("ArPreviewTile shows dimensions and fires preview", () => {
    const onPreview = vi.fn();
    render(<ArPreviewTile onPreview={onPreview} />);
    expect(screen.getByText(/172 x 88 x 82 cm/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /view in your space/i }));
    expect(onPreview).toHaveBeenCalled();
  });
});
