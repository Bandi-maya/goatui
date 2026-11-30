import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { EndpointCard, ParamTable, StatusCodeList, LanguageSwitcher, ChangelogEntry, VersionDropdown, CurlBlock, buildCurl, RateLimitMeter, WebhookEventList } from "../src";

describe("API reference UI", () => {
  it("EndpointCard toggles its body and highlights path params", () => {
    render(<EndpointCard method="GET" path="/v1/users/{id}" summary="Get a user"><p>Body text</p></EndpointCard>);
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("Body text")).not.toBeVisible();
    fireEvent.click(btn);
    expect(screen.getByText("Body text")).toBeVisible();
    expect(screen.getByText("{id}")).toBeInTheDocument();
  });
  it("ParamTable lists names, required pills and an empty state", () => {
    const { rerender } = render(<ParamTable params={[{ name: "limit", type: "integer", required: true, default: "20", description: "Page size" }]} />);
    expect(screen.getByText("Required")).toBeInTheDocument();
    expect(screen.getByText("Page size")).toBeInTheDocument();
    rerender(<ParamTable params={[]} />);
    expect(screen.getByText("No parameters.")).toBeInTheDocument();
  });
  it("StatusCodeList renders each code", () => {
    render(<StatusCodeList codes={[{ code: 200, meaning: "OK" }, { code: 429, meaning: "Too many requests", description: "Slow down" }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Slow down")).toBeInTheDocument();
  });
  it("LanguageSwitcher changes code with arrow keys", () => {
    const fn = vi.fn();
    render(<LanguageSwitcher onValueChange={fn} snippets={[{ id: "js", label: "JavaScript", code: "fetch()" }, { id: "py", label: "Python", code: "requests.get()" }]} />);
    expect(screen.getByText("fetch()")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("tab", { name: "JavaScript" }), { key: "ArrowRight" });
    expect(fn).toHaveBeenCalledWith("py");
    expect(screen.getByText("requests.get()")).toBeInTheDocument();
  });
  it("ChangelogEntry groups changes by kind", () => {
    render(<ChangelogEntry version="v2.1.0" date="Nov 20" latest changes={[{ kind: "added", text: "New filter" }, { kind: "fixed", text: "Crash" }, { kind: "added", text: "Dark mode" }]} />);
    expect(screen.getByText("Latest")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 4 })).toHaveLength(2);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });
  it("VersionDropdown opens, moves with the keyboard and selects", () => {
    const fn = vi.fn();
    render(<VersionDropdown onValueChange={fn} versions={[{ id: "3", label: "v3", tag: "latest" }, { id: "2", label: "v2" }, { id: "1", label: "v1", tag: "deprecated" }]} />);
    const btn = screen.getByRole("combobox");
    fireEvent.keyDown(btn, { key: "ArrowDown" });
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    fireEvent.keyDown(btn, { key: "ArrowDown" });
    fireEvent.keyDown(btn, { key: "Enter" });
    expect(fn).toHaveBeenCalledWith("2");
    expect(screen.queryByRole("listbox")).toBeNull();
  });
  it("buildCurl quotes values and masks the Authorization header", () => {
    const t = buildCurl({ method: "POST", url: "https://a.com/x", headers: { Authorization: "Bearer sk_live", "Content-Type": "application/json" }, body: "{\"a\":\"it's\"}", maskAuth: true });
    expect(t).toContain("curl -X POST 'https://a.com/x'");
    expect(t).toContain("<YOUR_API_KEY>");
    expect(t).not.toContain("sk_live");
    expect(t).toContain("'\\''");
  });
  it("CurlBlock shows the command", () => {
    render(<CurlBlock url="https://a.com" headers={{ Authorization: "Bearer secret" }} />);
    expect(screen.getByText(/curl -X GET/)).toBeInTheDocument();
    expect(screen.queryByText(/secret/)).toBeNull();
  });
  it("WebhookEventList toggles events and selects a whole group", () => {
    const fn = vi.fn();
    render(<WebhookEventList onValueChange={fn} events={[{ name: "user.created", description: "x", group: "Users" }, { name: "user.deleted", description: "y", group: "Users" }, { name: "invoice.paid", description: "z", group: "Billing" }]} />);
    fireEvent.click(screen.getByRole("switch", { name: /invoice.paid/ }));
    expect(fn).toHaveBeenLastCalledWith(["invoice.paid"]);
    fireEvent.click(screen.getAllByRole("button", { name: "Select all" })[0]);
    expect(fn).toHaveBeenLastCalledWith(expect.arrayContaining(["user.created", "user.deleted"]));
  });
});
