import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PortfolioValueTile } from "../src/components/portfolio-value-tile";
import { HoldingRow } from "../src/components/holding-row";
import { PriceAlertRow } from "../src/components/price-alert-row";
import { OrderTicketForm } from "../src/components/order-ticket-form";
import { WatchlistRow } from "../src/components/watchlist-row";
import { AssetStatGrid } from "../src/components/asset-stat-grid";
import { OrderBookDepthRow } from "../src/components/order-book-depth-row";
import { TaxLotRow } from "../src/components/tax-lot-row";
import { NewsSentimentChipRow } from "../src/components/news-sentiment-chip-row";
import { RiskToleranceSliderCard } from "../src/components/risk-tolerance-slider-card";
import { StakingRewardTile } from "../src/components/staking-reward-tile";
import { WalletAddressQrCard } from "../src/components/wallet-address-qr-card";

describe("PortfolioValueTile", () => {
  it("switches ranges and reports", () => {
    const onRangeChange = vi.fn();
    render(<PortfolioValueTile onRangeChange={onRangeChange} />);
    expect(screen.getByText("+1.8% 1D")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "1W" }));
    expect(onRangeChange).toHaveBeenCalledWith("1W");
    expect(screen.getByText("-2.4% 1W")).toBeInTheDocument();
  });
});

describe("HoldingRow", () => {
  it("shows allocation and selects", () => {
    const onSelect = vi.fn();
    render(<HoldingRow onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("button", { name: "Bitcoin, 42 percent of portfolio" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.getByText("42%")).toBeInTheDocument();
  });
});

describe("PriceAlertRow", () => {
  it("pauses and deletes", () => {
    const onToggle = vi.fn();
    const onDelete = vi.fn();
    render(<PriceAlertRow onToggle={onToggle} onDelete={onDelete} />);
    expect(screen.getByText("4.2% away")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: "BTC price alert" }));
    expect(onToggle).toHaveBeenCalledWith(false);
    expect(screen.getByText("Alert paused")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Delete BTC alert" }));
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});

describe("OrderTicketForm", () => {
  it("computes total and submits a limit sell", () => {
    const onSubmit = vi.fn();
    render(<OrderTicketForm marketPrice={1000} onSubmit={onSubmit} />);
    expect(screen.getByText("₹1")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Sell" }));
    fireEvent.click(screen.getByRole("radio", { name: "Limit" }));
    fireEvent.change(screen.getByLabelText("Limit price"), { target: { value: "2000" } });
    expect(screen.getByText("₹2")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Sell BTC" }));
    expect(onSubmit).toHaveBeenCalledWith({ side: "sell", type: "limit", qty: 0.001, price: 2000, total: 2 });
  });
});

describe("WatchlistRow", () => {
  it("stars and opens", () => {
    const onStar = vi.fn();
    const onSelect = vi.fn();
    render(<WatchlistRow onStar={onStar} onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("button", { name: "Star ETH" }));
    expect(onStar).toHaveBeenCalledWith(true);
    fireEvent.click(screen.getByRole("button", { name: "Open Ethereum" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("img", { name: "ETH 7 day trend" })).toBeInTheDocument();
  });
});

describe("AssetStatGrid", () => {
  it("renders the four stats", () => {
    render(<AssetStatGrid />);
    expect(screen.getByText("Market cap")).toBeInTheDocument();
    expect(screen.getByText("19.8M BTC")).toBeInTheDocument();
    expect(screen.getByText("All-time high")).toBeInTheDocument();
  });
});

describe("OrderBookDepthRow", () => {
  it("renders bid figures", () => {
    render(<OrderBookDepthRow />);
    expect(screen.getByText("69,10,500")).toBeInTheDocument();
    expect(screen.getByText("0.214")).toBeInTheDocument();
  });
});

describe("TaxLotRow", () => {
  it("shows long-term gain and selects", () => {
    const onSelect = vi.fn();
    render(<TaxLotRow onSelect={onSelect} />);
    expect(screen.getByText("Long term")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /BTC lot from 12 Jan 2025/ }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});


describe("RiskToleranceSliderCard", () => {
  it("snaps to a worded stop", () => {
    const onChange = vi.fn();
    render(<RiskToleranceSliderCard onChange={onChange} />);
    expect(screen.getByText("Balanced")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Risk tolerance"), { target: { value: "4" } });
    expect(onChange).toHaveBeenCalledWith(4);
    expect(screen.getByText("Aggressive")).toBeInTheDocument();
    expect(screen.getByText(/40% swings/)).toBeInTheDocument();
  });
});

describe("StakingRewardTile", () => {
  it("claims rewards", () => {
    const onClaim = vi.fn();
    render(<StakingRewardTile onClaim={onClaim} />);
    expect(screen.getByText("0.0042 ETH")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Claim rewards" }));
    expect(onClaim).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Rewards claimed")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Claimed" })).toBeDisabled();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  it("filters and clears", () => {
    const onFilter = vi.fn();
    render(<NewsSentimentChipRow onFilter={onFilter} />);
    fireEvent.click(screen.getByRole("radio", { name: /Bullish/ }));
    expect(onFilter).toHaveBeenLastCalledWith("bullish");
    expect(screen.getByText("Showing bullish news")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: /Bullish/ }));
    expect(onFilter).toHaveBeenLastCalledWith(null);
  });

  it("copies the address and warns about the network", () => {
    const onCopy = vi.fn();
    render(<WalletAddressQrCard onCopy={onCopy} />);
    expect(screen.getByText(/Send only BTC on the Bitcoin network/)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "QR code for BTC address" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Copy wallet address" }));
    expect(onCopy).toHaveBeenCalledWith("bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh");
  });
});
