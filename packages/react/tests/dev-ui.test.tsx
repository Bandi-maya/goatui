import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { TerminalWindow, LogViewer, JsonTree, UnifiedDiff, MarkdownPreview, ConsolePanel, ApiExchangePanel, UptimeStrip, EnvTable, ShortcutSheet } from "../src";

describe("developer UI", () => {
  it("LogViewer filters by level and search, with counts", () => {
    const entries = [{ id: "1", time: "10:00", level: "info" as const, message: "server up" }, { id: "2", time: "10:01", level: "error" as const, message: "db failed" }];
    render(<LogViewer entries={entries} />);
    fireEvent.click(screen.getByRole("button", { name: /error/i }));
    expect(screen.queryByText("db failed")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /error/i }));
    fireEvent.change(screen.getByLabelText("Search logs"), { target: { value: "server" } });
    expect(screen.queryByText(/db/)).toBeNull();
    fireEvent.change(screen.getByLabelText("Search logs"), { target: { value: "zzz" } });
    expect(screen.getByText("No lines match.")).toBeInTheDocument();
  });
  it("JsonTree opens and closes containers", () => {
    render(<JsonTree data={{ a: { b: 1 }, list: [1, 2] }} defaultDepth={1} />);
    expect(screen.queryByText("1")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /^a/ }));
    expect(screen.getByText("1")).toBeInTheDocument();
  });
  it("UnifiedDiff counts additions and deletions and folds unchanged lines", () => {
    render(<UnifiedDiff before={"a\nb\nc"} after={"a\nx\nc"} />);
    expect(screen.getByLabelText("1 additions")).toHaveTextContent("+1");
    expect(screen.getByLabelText("1 deletions")).toHaveTextContent("-1");
    fireEvent.click(screen.getByRole("button", { name: "Changes only" }));
    expect(screen.queryByText("a")).toBeNull();
  });
  it("MarkdownPreview renders blocks and never injects HTML or unsafe links", () => {
    const { container } = render(<MarkdownPreview source={"# Title\n\nSome **bold** and `code` <b>x</b> [bad](javascript:alert(1)) [ok](https://a.com)\n\n- one\n- two"} />);
    expect(screen.getByRole("heading", { name: "Title" })).toBeInTheDocument();
    expect(container.querySelector("strong")).toHaveTextContent("bold");
    expect(container.querySelector("b")).toBeNull();
    expect(container.querySelectorAll("a")).toHaveLength(1);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
  it("ApiExchangePanel switches tabs and shows status", () => {
    render(<ApiExchangePanel exchange={{ method: "POST", url: "/v1/x", status: 404, durationMs: 12, requestBody: "REQ", responseBody: "RES", requestHeaders: { a: "b" } }} />);
    expect(screen.getByText("RES")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Request" }));
    expect(screen.getByText("REQ")).toBeInTheDocument();
    expect(screen.getByText("404")).toBeInTheDocument();
  });
  it("UptimeStrip computes uptime and announces hovered day", () => {
    render(<UptimeStrip days={[{ date: "Jan 1", state: "up" }, { date: "Jan 2", state: "down" }]} />);
    expect(screen.getByText("50.00% uptime")).toBeInTheDocument();
    fireEvent.focus(screen.getByLabelText("Jan 2: Outage"));
    expect(screen.getByText(/Jan 2 · Outage/)).toBeInTheDocument();
  });
  it("EnvTable masks secrets until shown and copies", () => {
    const fn = vi.fn();
    render(<EnvTable vars={[{ key: "API_KEY", value: "s3cret" }, { key: "PORT", value: "3000" }]} onCopyValue={fn} />);
    expect(screen.queryByText("s3cret")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show API_KEY" }));
    expect(screen.getByText("s3cret")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Copy PORT" }));
    expect(fn).toHaveBeenCalledWith("PORT", "3000");
  });
  it("ShortcutSheet filters and hides empty groups", () => {
    render(<ShortcutSheet groups={[{ title: "Nav", items: [{ keys: ["G", "H"], label: "Go home" }] }, { title: "Edit", items: [{ keys: ["Cmd", "K"], label: "Command menu" }] }]} />);
    fireEvent.change(screen.getByLabelText("Filter shortcuts"), { target: { value: "home" } });
    expect(screen.queryByRole("region", { name: "Edit" })).toBeNull();
    expect(screen.getByRole("region", { name: "Nav" })).toBeInTheDocument();
  });
});
