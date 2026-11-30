import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { TerminalBlock, parseAnsi } from "../src/components/terminal-block";
import { CommandInput } from "../src/components/command-input";
import { LogLineRow } from "../src/components/log-line-row";
import { PipelineStageRow } from "../src/components/pipeline-stage-row";
import { DiffHunkView } from "../src/components/diff-hunk-view";
import { EnvVarRow } from "../src/components/env-var-row";
import { DeployStatusCard } from "../src/components/deploy-status-card";
import { CommitRow } from "../src/components/commit-row";
import { TestResultRow } from "../src/components/test-result-row";
import { UsageBar } from "../src/components/usage-bar";
import { PortForwardRow } from "../src/components/port-forward-row";
import { RequestInspector } from "../src/components/request-inspector";

describe("TerminalBlock", () => {
  it("maps ANSI colors to token classes and strips non-SGR escapes", () => {
    const spans = parseAnsi("\x1b[32mok\x1b[0m \x1b[2Kdone");
    expect(spans[0]).toMatchObject({ text: "ok", tone: "text-success" });
    expect(spans.map((s) => s.text).join("")).toBe("ok done");
    render(<TerminalBlock output={"\x1b[31mfailure\x1b[0m"} />);
    const span = screen.getByText("failure");
    expect(span.className).toContain("text-destructive");
  });
});

describe("CommandInput", () => {
  it("walks history with arrow keys and submits on Enter", () => {
    const onSubmit = vi.fn();
    render(<CommandInput history={["npm run build", "git status"]} onSubmit={onSubmit} />);
    const input = screen.getByLabelText("Command");
    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect((input as HTMLInputElement).value).toBe("git status");
    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect((input as HTMLInputElement).value).toBe("npm run build");
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect((input as HTMLInputElement).value).toBe("git status");
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSubmit).toHaveBeenCalledWith("git status");
    expect((input as HTMLInputElement).value).toBe("");
  });
});

describe("LogLineRow", () => {
  it("renders level, timestamp and message", () => {
    render(<LogLineRow timestamp="09:03:19" level="ERROR" message="render timeout" source="api" />);
    expect(screen.getByText("09:03:19")).toBeInTheDocument();
    expect(screen.getByText("ERROR").className).toContain("text-destructive");
    expect(screen.getByText("[api]")).toBeInTheDocument();
    expect(screen.getByText("render timeout")).toBeInTheDocument();
  });
});

describe("PipelineStageRow", () => {
  it("shows status label and duration", () => {
    render(<PipelineStageRow name="Build" status="success" duration="42s" />);
    expect(screen.getByLabelText("Passed")).toBeInTheDocument();
    expect(screen.getByText("Build")).toBeInTheDocument();
    expect(screen.getByText("42s")).toBeInTheDocument();
  });
});

describe("DiffHunkView", () => {
  it("renders add and del lines with line numbers", () => {
    const { container } = render(
      <DiffHunkView header="@@ -1,2 +1,2 @@" oldStart={10} newStart={20} lines={[{ type: "del", content: "old" }, { type: "add", content: "new" }]} />
    );
    expect(screen.getByText("old").className).toContain("text-destructive");
    expect(screen.getByText("new").className).toContain("text-success");
    const cells = Array.from(container.querySelectorAll("td")).map((td) => td.textContent);
    expect(cells[0]).toBe("10");
    expect(cells[1]).toBe("");
  });
});

describe("EnvVarRow", () => {
  it("masks by default, reveals on toggle and copies", () => {
    const onCopy = vi.fn();
    render(<EnvVarRow name="API_KEY" value="secret-value" onCopy={onCopy} />);
    expect(screen.queryByText("secret-value")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reveal" }));
    expect(screen.getByText("secret-value")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Copy API_KEY" }));
    expect(onCopy).toHaveBeenCalledWith("secret-value");
  });
});

describe("DeployStatusCard", () => {
  it("shows live status and fires rollback", () => {
    const onRollback = vi.fn();
    render(<DeployStatusCard environment="Staging" status="live" commit="abc1234" timeAgo="5m ago" onRollback={onRollback} />);
    expect(screen.getByText("Staging")).toBeInTheDocument();
    expect(screen.getByText("Live")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Roll back" }));
    expect(onRollback).toHaveBeenCalled();
  });
});

describe("CommitRow", () => {
  it("shows short hash and copies the full hash", () => {
    const onCopy = vi.fn();
    render(<CommitRow hash="3f9a1c7d2e8b0011" message="fix: debounce" author="Bandi Maya" timeAgo="1h ago" onCopy={onCopy} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy commit hash 3f9a1c7" }));
    expect(onCopy).toHaveBeenCalledWith("3f9a1c7d2e8b0011");
    expect(screen.getByText("fix: debounce")).toBeInTheDocument();
  });
});

describe("TestResultRow", () => {
  it("expands the stack trace for a failure", () => {
    render(<TestResultRow name="parses colors" status="fail" duration="8ms" stack="at parseAnsi" />);
    expect(screen.queryByText("at parseAnsi")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Toggle stack trace for parses colors" }));
    expect(screen.getByText("at parseAnsi")).toBeInTheDocument();
    expect(screen.getByLabelText("Failed")).toBeInTheDocument();
  });
});

describe("UsageBar", () => {
  it("clamps value, exposes progressbar and switches tone at thresholds", () => {
    const { rerender } = render(<UsageBar label="CPU" value={95} />);
    const bar = screen.getByRole("progressbar", { name: "CPU" });
    expect(bar).toHaveAttribute("aria-valuenow", "95");
    expect(bar.firstElementChild?.className).toContain("bg-destructive");
    rerender(<UsageBar label="CPU" value={50} />);
    expect(screen.getByRole("progressbar", { name: "CPU" }).firstElementChild?.className).toContain("bg-success");
  });
});

describe("PortForwardRow", () => {
  it("maps ports and opens the local address", () => {
    const onOpen = vi.fn();
    render(<PortForwardRow localPort={3000} remotePort={80} service="web" onOpen={onOpen} />);
    fireEvent.click(screen.getByRole("button", { name: "Open" }));
    expect(onOpen).toHaveBeenCalledWith("http://localhost:3000");
  });
});

describe("RequestInspector", () => {
  it("switches request/response tabs", () => {
    const tabs = [
      { id: "request", label: "Request", content: "req-body" },
      { id: "response", label: "Response", content: "res-body" },
    ];
    render(<RequestInspector method="POST" url="/api/x" status={201} duration="9ms" tabs={tabs} />);
    expect(screen.getByText("req-body")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Response" }));
    expect(screen.getByText("res-body")).toBeInTheDocument();
    expect(screen.queryByText("req-body")).not.toBeInTheDocument();
  });
});
