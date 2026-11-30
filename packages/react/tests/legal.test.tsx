import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CookieConsentBanner, PreferenceTogglePanel, TermsAcceptanceRow, PolicySectionNav, DataExportCard, AccountDeletionFlow, ConsentReceiptRow, AgeGateDialog, AccessibilityStatement, PolicyChangelog, DpaSigningCard, RegionSelector } from "../src";

const cats = [{ id: "needed", label: "Necessary", description: "Required", required: true }, { id: "stats", label: "Analytics", description: "Usage" }];

describe("PreferenceTogglePanel", () => {
  it("keeps required on, toggles optional and saves", async () => {
    const onSave = vi.fn();
    render(<PreferenceTogglePanel categories={cats} onSave={onSave} />);
    expect(screen.getByRole("switch", { name: "Necessary" })).toBeDisabled();
    await userEvent.click(screen.getByRole("switch", { name: "Analytics" }));
    await userEvent.click(screen.getByRole("button", { name: "Save choices" }));
    expect(onSave).toHaveBeenCalledWith({ needed: true, stats: true });
    expect(screen.getByRole("status")).toHaveTextContent("Choices saved.");
    await userEvent.click(screen.getByRole("button", { name: "Reject optional" }));
    expect(screen.getByRole("switch", { name: "Analytics" })).toHaveAttribute("aria-checked", "false");
  });
});

describe("CookieConsentBanner", () => {
  it("rejects optional with equal weight and hides", async () => {
    const onDecision = vi.fn();
    const { container } = render(<CookieConsentBanner categories={cats} onDecision={onDecision} />);
    await userEvent.click(screen.getByRole("button", { name: "Reject optional" }));
    expect(onDecision).toHaveBeenCalledWith({ needed: true, stats: false });
    expect(container).toBeEmptyDOMElement();
  });
  it("customizes then saves", async () => {
    const onDecision = vi.fn();
    render(<CookieConsentBanner categories={cats} onDecision={onDecision} />);
    await userEvent.click(screen.getByRole("button", { name: "Customize" }));
    await userEvent.click(screen.getByRole("switch", { name: "Analytics" }));
    await userEvent.click(screen.getByRole("button", { name: "Save choices" }));
    expect(onDecision).toHaveBeenCalledWith({ needed: true, stats: true });
  });
});

describe("TermsAcceptanceRow", () => {
  it("toggles and shows an error", async () => {
    const onCheckedChange = vi.fn();
    render(<TermsAcceptanceRow links={[{ label: "Terms", href: "/t" }, { label: "Privacy", href: "/p" }]} onCheckedChange={onCheckedChange} error="Accept to continue" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Accept to continue");
    await userEvent.click(screen.getByRole("checkbox"));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    await userEvent.click(screen.getByRole("link", { name: "Terms" }));
    expect(screen.getByRole("checkbox")).toBeChecked();
  });
});

describe("PolicySectionNav", () => {
  it("marks the current section", async () => {
    const onNavigate = vi.fn();
    render(<PolicySectionNav sections={[{ id: "a", title: "Intro" }, { id: "b", title: "Data" }]} onNavigate={onNavigate} />);
    await userEvent.click(screen.getByRole("link", { name: /Data/ }));
    expect(screen.getByRole("link", { name: /Data/ })).toHaveAttribute("aria-current", "location");
    expect(onNavigate).toHaveBeenCalledWith("b");
  });
});

describe("DataExportCard", () => {
  it("requests with the chosen format then waits", async () => {
    const onRequest = vi.fn();
    render(<DataExportCard onRequest={onRequest} />);
    await userEvent.selectOptions(screen.getByLabelText("Format"), "CSV");
    await userEvent.click(screen.getByRole("button", { name: "Request export" }));
    expect(onRequest).toHaveBeenCalledWith("CSV");
    expect(screen.getByRole("status")).toHaveTextContent("Request received");
    expect(screen.queryByRole("button", { name: "Request export" })).toBeNull();
  });
  it("shows a download when ready", () => {
    render(<DataExportCard state="ready" downloadHref="/x.json" expires="Friday" />);
    expect(screen.getByRole("link", { name: "Download JSON" })).toHaveAttribute("href", "/x.json");
  });
});

describe("AccountDeletionFlow", () => {
  it("needs the exact word before deleting", async () => {
    const onConfirm = vi.fn();
    render(<AccountDeletionFlow onConfirm={onConfirm} graceDays={14} />);
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    const del = screen.getByRole("button", { name: "Delete account" });
    expect(del).toBeDisabled();
    await userEvent.type(screen.getByLabelText(/Type DELETE/), "delete");
    expect(del).toBeDisabled();
    await userEvent.clear(screen.getByLabelText(/Type DELETE/));
    await userEvent.type(screen.getByLabelText(/Type DELETE/), "DELETE");
    await userEvent.click(del);
    expect(onConfirm).toHaveBeenCalled();
    expect(screen.getByText(/14 days/)).toBeInTheDocument();
  });
});

describe("ConsentReceiptRow", () => {
  it("withdraws consent", async () => {
    const onWithdraw = vi.fn();
    render(<ConsentReceiptRow purpose="Analytics" granted time="Today" onWithdraw={onWithdraw} />);
    await userEvent.click(screen.getByRole("button", { name: "Withdraw consent for Analytics" }));
    expect(onWithdraw).toHaveBeenCalled();
    expect(screen.getByText("Withdrawn")).toBeInTheDocument();
  });
});

describe("AgeGateDialog", () => {
  it("lets an adult in and blocks a minor", async () => {
    const onResult = vi.fn();
    render(<AgeGateDialog onResult={onResult} />);
    await userEvent.keyboard("{Escape}");
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    const y = new Date().getFullYear();
    await userEvent.type(screen.getByLabelText("Date of birth"), `${y - 10}-01-01`);
    await userEvent.click(screen.getByRole("button", { name: "Enter" }));
    expect(onResult).toHaveBeenCalledWith(false);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });
  it("closes for an adult", async () => {
    const onResult = vi.fn();
    render(<AgeGateDialog onResult={onResult} />);
    await userEvent.type(screen.getByLabelText("Date of birth"), "1990-01-01");
    await userEvent.click(screen.getByRole("button", { name: "Enter" }));
    expect(onResult).toHaveBeenCalledWith(true);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("AccessibilityStatement and PolicyChangelog", () => {
  it("render status words and new versions", async () => {
    render(<><AccessibilityStatement standard="WCAG 2.2 AA" conformance="partial" reviewed="Nov 2026" contactEmail="a11y@example.com" issues={[{ id: "1", description: "Chart lacks a table", workaround: "Use export" }]} /><PolicyChangelog acceptedVersion="1.0" versions={[{ version: "1.1", date: "Nov", summary: "Updated retention.", changes: ["Retention is 12 months"] }, { version: "1.0", date: "Jan", summary: "First." }]} /></>);
    expect(screen.getByText("Partially conforms")).toBeInTheDocument();
    expect(screen.getByText("Workaround: Use export")).toBeInTheDocument();
    expect(screen.getByText("New")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Version 1.0/ }));
    expect(screen.getByText("First.")).toBeVisible();
  });
});

describe("DpaSigningCard", () => {
  it("needs name, title and authority", async () => {
    const onSign = vi.fn();
    render(<DpaSigningCard documentHref="/dpa" version="2.1" onSign={onSign} />);
    const sign = screen.getByRole("button", { name: "Sign agreement" });
    expect(sign).toBeDisabled();
    await userEvent.type(screen.getByLabelText("Full name"), "Ada");
    await userEvent.type(screen.getByLabelText("Job title"), "CTO");
    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(sign);
    expect(onSign).toHaveBeenCalledWith(expect.objectContaining({ name: "Ada", title: "CTO" }));
    expect(screen.getByRole("status")).toHaveTextContent("Signed by Ada, CTO");
  });
});

describe("RegionSelector", () => {
  it("skips unavailable regions with arrows and warns on change", async () => {
    const onValueChange = vi.fn();
    render(<RegionSelector onValueChange={onValueChange} regions={[{ id: "eu", label: "EU" }, { id: "uk", label: "UK", disabled: true }, { id: "us", label: "US" }]} />);
    screen.getByRole("radio", { name: /EU/ }).focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(onValueChange).toHaveBeenCalledWith("us");
    expect(screen.getByRole("status")).toHaveTextContent("moves your existing data");
  });
});
