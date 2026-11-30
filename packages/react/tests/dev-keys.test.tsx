import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ApiKeyRevealRow } from "../src/components/api-key-reveal-row";
import { ApiRequestLogRow } from "../src/components/api-request-log-row";
import { WebhookEndpointCard } from "../src/components/webhook-endpoint-card";
import { RateLimitUsageBar } from "../src/components/rate-limit-usage-bar";
import { SandboxTestToggle } from "../src/components/sandbox-test-toggle";
import { OAuthScopePicker } from "../src/components/oauth-scope-picker";

describe("ApiKeyRevealRow", () => {
  it("masks all but the last four and reveals", () => {
    render(<ApiKeyRevealRow name="Prod key" secret="sk_live_abcd1234" />);
    expect(screen.getByLabelText("API key hidden")).toHaveTextContent("••••••••••••1234");
    expect(screen.queryByText("sk_live_abcd1234")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Reveal" }));
    expect(screen.getByLabelText("API key")).toHaveTextContent("sk_live_abcd1234");
  });
  it("needs a second press to rotate and can be cancelled", () => {
    const onRotate = vi.fn();
    render(<ApiKeyRevealRow name="Prod key" secret="sk_live_abcd1234" onRotate={onRotate} />);
    fireEvent.click(screen.getByRole("button", { name: "Rotate" }));
    expect(onRotate).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.getByRole("button", { name: "Rotate" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Rotate" }));
    fireEvent.click(screen.getByRole("button", { name: "Confirm rotate" }));
    expect(onRotate).toHaveBeenCalledTimes(1);
  });
});

describe("ApiRequestLogRow", () => {
  it("describes status in words", () => {
    render(<ApiRequestLogRow method="POST" path="/v1/charges" status={502} durationMs={840} />);
    expect(screen.getByLabelText("POST /v1/charges, status 502 server error, 840 ms")).toBeInTheDocument();
  });
});

describe("WebhookEndpointCard", () => {
  it("rates health, toggles and sends a test", () => {
    const onEnabledChange = vi.fn();
    const onSendTest = vi.fn();
    render(<WebhookEndpointCard url="https://x.test/hook" events={["charge.paid"]} delivered={950} failed={50} onEnabledChange={onEnabledChange} onSendTest={onSendTest} />);
    expect(screen.getByRole("status")).toHaveTextContent("Degraded");
    expect(screen.getByRole("status")).toHaveTextContent("95.0% of 1,000 delivered, 50 failed");
    fireEvent.click(screen.getByRole("button", { name: "Send test event" }));
    expect(onSendTest).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("switch"));
    expect(onEnabledChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole("button", { name: "Send test event" })).toBeDisabled();
  });
  it("says healthy, failing and empty", () => {
    const { rerender } = render(<WebhookEndpointCard url="u" events={[]} delivered={1000} failed={1} />);
    expect(screen.getByRole("status")).toHaveTextContent("Healthy");
    rerender(<WebhookEndpointCard url="u" events={[]} delivered={10} failed={90} />);
    expect(screen.getByRole("status")).toHaveTextContent("Failing");
    rerender(<WebhookEndpointCard url="u" events={[]} delivered={0} failed={0} />);
    expect(screen.getByRole("status")).toHaveTextContent("No deliveries yet");
  });
});

describe("RateLimitUsageBar", () => {
  it("warns from 80 percent and states the limit", () => {
    const { rerender } = render(<RateLimitUsageBar used={50} limit={100} />);
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
    rerender(<RateLimitUsageBar used={85} limit={100} resets="Resets in 24 s" />);
    expect(screen.getByRole("status")).toHaveTextContent("Close to the limit · Resets in 24 s");
    rerender(<RateLimitUsageBar used={140} limit={100} />);
    expect(screen.getByRole("status")).toHaveTextContent("Limit reached");
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "100");
  });
});

describe("SandboxTestToggle", () => {
  it("switches between test and live", () => {
    const onTestModeChange = vi.fn();
    render(<SandboxTestToggle onTestModeChange={onTestModeChange} />);
    expect(screen.getByText("Test mode")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: "Test mode" }));
    expect(onTestModeChange).toHaveBeenCalledWith(false);
    expect(screen.getByText("Live mode")).toBeInTheDocument();
  });
});

describe("OAuthScopePicker", () => {
  it("counts selections and flags sensitive ones", () => {
    const onValueChange = vi.fn();
    render(<OAuthScopePicker scopes={[{ id: "read:users", description: "Read users" }, { id: "write:billing", description: "Change billing", sensitive: true }]} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("checkbox", { name: /write:billing/ }));
    expect(onValueChange).toHaveBeenCalledWith(["write:billing"]);
    expect(screen.getByRole("status")).toHaveTextContent("1 selected, 1 sensitive");
    expect(screen.getByText("Sensitive")).toBeInTheDocument();
  });
});
