import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { SdkInstallTabs } from "../src/components/sdk-install-tabs";
import { ChangelogVersionPill } from "../src/components/changelog-version-pill";
import { UsageQuotaTile } from "../src/components/usage-quota-tile";
import { ApiErrorCodeRow } from "../src/components/api-error-code-row";
import { DeployStatusRow } from "../src/components/deploy-status-row";
import { EnvVariableRow } from "../src/components/env-variable-row";

const tabs = [{ id: "js", label: "JavaScript", command: "npm i acme" }, { id: "py", label: "Python", command: "pip install acme" }];

describe("SdkInstallTabs", () => {
  it("switches tabs with arrows and wraps", () => {
    const onValueChange = vi.fn();
    render(<SdkInstallTabs tabs={tabs} onValueChange={onValueChange} />);
    expect(screen.getByRole("tabpanel")).toHaveTextContent("npm i acme");
    fireEvent.keyDown(screen.getByRole("tab", { name: "JavaScript" }), { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith("py");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("pip install acme");
    fireEvent.keyDown(screen.getByRole("tab", { name: "Python" }), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "JavaScript" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "Python" })).toHaveAttribute("tabindex", "-1");
  });
  it("copies the command", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    const onCopy = vi.fn();
    render(<SdkInstallTabs tabs={tabs} onCopy={onCopy} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(writeText).toHaveBeenCalledWith("npm i acme");
    expect(onCopy).toHaveBeenCalledWith("npm i acme");
    await waitFor(() => expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument());
  });
});

describe("ChangelogVersionPill", () => {
  it("writes the kind", () => {
    render(<ChangelogVersionPill version="v2.0.0" kind="breaking" date="Nov 2026" />);
    expect(screen.getByText("Breaking")).toBeInTheDocument();
    expect(screen.getByText("v2.0.0")).toBeInTheDocument();
  });
});

describe("UsageQuotaTile", () => {
  it("shows percent and meter", () => {
    render(<UsageQuotaTile label="API calls" used={8500} quota={10000} history={[1, 3, 2]} />);
    expect(screen.getByText("85% of quota used")).toBeInTheDocument();
    expect(screen.getByRole("meter", { name: "API calls used" })).toHaveAttribute("aria-valuenow", "8500");
  });
});

describe("ApiErrorCodeRow", () => {
  it("expands to show the fix", () => {
    const onOpenChange = vi.fn();
    render(<ApiErrorCodeRow code="invalid_key" httpStatus={401} title="Bad API key" description="Check the key." onOpenChange={onOpenChange} />);
    const b = screen.getByRole("button", { name: /invalid_key/ });
    expect(b).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("Check the key.")).not.toBeVisible();
    fireEvent.click(b);
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("Check the key.")).toBeVisible();
  });
  it("is not expandable without a description", () => {
    render(<ApiErrorCodeRow code="x" httpStatus={500} title="Oops" />);
    expect(screen.getByRole("button")).toBeDisabled();
  });
});

describe("DeployStatusRow", () => {
  it("offers retry only when failed", () => {
    const onRetry = vi.fn();
    const { rerender } = render(<DeployStatusRow name="web" status="building" onRetry={onRetry} />);
    expect(screen.getByRole("status")).toHaveTextContent("Building");
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<DeployStatusRow name="web" status="failed" onRetry={onRetry} />);
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalled();
  });
});

describe("EnvVariableRow", () => {
  it("masks until shown and removes", () => {
    const onRemove = vi.fn();
    render(<EnvVariableRow name="DATABASE_URL" value="postgres://secret" onRemove={onRemove} />);
    expect(screen.queryByText("postgres://secret")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show DATABASE_URL" }));
    expect(screen.getByText("postgres://secret")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remove DATABASE_URL" }));
    expect(onRemove).toHaveBeenCalled();
  });
});
